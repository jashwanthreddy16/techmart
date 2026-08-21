import express from 'express';
import db from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Create new order
router.post('/', authenticateToken, (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    const userId = req.user.id;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item.' });
    }

    if (!shippingAddress) {
      return res.status(400).json({ error: 'Shipping address is required.' });
    }

    let calculatedTotal = 0;
    const verifiedItems = [];

    const getProductStmt = db.prepare('SELECT * FROM products WHERE id = ?');
    const updateStockStmt = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?');

    for (const item of items) {
      const product = getProductStmt.get(item.id);
      if (!product) {
        return res.status(400).json({ error: `Product ID ${item.id} not found.` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for '${product.name}'. Only ${product.stock} available.` });
      }

      const itemTotal = product.price * item.quantity;
      calculatedTotal += itemTotal;

      verifiedItems.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: item.quantity,
        subtotal: itemTotal
      });
    }

    const shippingFee = calculatedTotal >= 99 ? 0 : 9.99;
    const finalAmount = Math.round((calculatedTotal + shippingFee) * 100) / 100;
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

    const orderTransaction = db.transaction(() => {
      // Deduct stock
      for (const item of verifiedItems) {
        updateStockStmt.run(item.quantity, item.id, item.quantity);
      }

      // Save order
      db.prepare(`
        INSERT INTO orders (id, userId, items, totalAmount, shippingFee, status, shippingAddress, paymentMethod)
        VALUES (?, ?, ?, ?, ?, 'Processing', ?, ?)
      `).run(
        orderId,
        userId,
        JSON.stringify(verifiedItems),
        finalAmount,
        shippingFee,
        JSON.stringify(shippingAddress),
        paymentMethod || 'Credit Card'
      );
    });

    orderTransaction();

    const createdOrder = {
      id: orderId,
      userId,
      items: verifiedItems,
      totalAmount: finalAmount,
      shippingFee,
      status: 'Processing',
      shippingAddress,
      paymentMethod,
      createdAt: new Date().toISOString()
    };

    res.status(201).json({
      message: 'Order placed successfully!',
      order: createdOrder
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ error: 'Failed to process order.' });
  }
});

// Get user's order history
router.get('/user/:userId', authenticateToken, (req, res) => {
  try {
    const { userId } = req.params;

    if (req.user.id !== userId) {
      return res.status(403).json({ error: 'Unauthorized to view these order records.' });
    }

    const orders = db.prepare('SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC').all(userId);

    const formattedOrders = orders.map(ord => ({
      ...ord,
      items: JSON.parse(ord.items || '[]'),
      shippingAddress: JSON.parse(ord.shippingAddress || '{}')
    }));

    res.json({ orders: formattedOrders });
  } catch (error) {
    console.error('Fetch order history error:', error);
    res.status(500).json({ error: 'Failed to fetch order history.' });
  }
});

export default router;
