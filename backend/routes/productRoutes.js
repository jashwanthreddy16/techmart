import express from 'express';
import db from '../db.js';

const router = express.Router();

// Get all products with search, category filtering, and sorting
router.get('/', (req, res) => {
  try {
    const { q, category, sort } = req.query;

    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category && category !== 'All') {
      sql += ' AND LOWER(category) = LOWER(?)';
      params.push(category);
    }

    if (q) {
      sql += ' AND (LOWER(name) LIKE ? OR LOWER(description) LIKE ? OR LOWER(category) LIKE ?)';
      const searchTerm = `%${q.toLowerCase()}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (sort === 'price_asc') {
      sql += ' ORDER BY price ASC';
    } else if (sort === 'price_desc') {
      sql += ' ORDER BY price DESC';
    } else if (sort === 'rating') {
      sql += ' ORDER BY rating DESC';
    } else {
      sql += ' ORDER BY rating DESC, reviewsCount DESC';
    }

    const products = db.prepare(sql).all(...params);

    const formattedProducts = products.map(prod => ({
      ...prod,
      specs: JSON.parse(prod.specs || '{}'),
      fastDelivery: Boolean(prod.fastDelivery)
    }));

    res.json({ count: formattedProducts.length, products: formattedProducts });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to retrieve product listings.' });
  }
});

// Get single product details by ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    const formattedProduct = {
      ...product,
      specs: JSON.parse(product.specs || '{}'),
      fastDelivery: Boolean(product.fastDelivery)
    };

    res.json({ product: formattedProduct });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product details.' });
  }
});

export default router;
