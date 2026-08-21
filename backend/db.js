import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbFilePath = path.join(__dirname, 'database.json');

// In-Memory Data Store backed by JSON file
let store = {
  users: [],
  products: [],
  orders: []
};

function saveToDisk() {
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save database to disk:', err);
  }
}

function loadFromDisk() {
  if (fs.existsSync(dbFilePath)) {
    try {
      const data = fs.readFileSync(dbFilePath, 'utf-8');
      store = JSON.parse(data);
    } catch (err) {
      console.warn('Could not read existing database file. Starting fresh.', err);
      store = { users: [], products: [], orders: [] };
    }
  } else {
    saveToDisk();
  }
}

export function initDb() {
  loadFromDisk();
  console.log('⚡ Pure JS Database initialized successfully at:', dbFilePath);
}

class Statement {
  constructor(sql) {
    this.sql = sql.trim();
  }

  get(...params) {
    const sql = this.sql;

    if (sql.includes('SELECT COUNT(*) as count FROM products')) {
      return { count: store.products.length };
    }

    if (sql.includes('SELECT * FROM users WHERE email = ?')) {
      const email = params[0];
      return store.users.find(u => u.email.toLowerCase() === String(email).toLowerCase()) || undefined;
    }

    if (sql.includes('SELECT id, name, email, address, createdAt FROM users WHERE id = ?')) {
      const id = params[0];
      const u = store.users.find(user => user.id === id);
      if (!u) return undefined;
      return { id: u.id, name: u.name, email: u.email, address: u.address, createdAt: u.createdAt };
    }

    if (sql.includes('SELECT * FROM products WHERE id = ?')) {
      const id = params[0];
      return store.products.find(p => p.id === id) || undefined;
    }

    return undefined;
  }

  all(...params) {
    const sql = this.sql;

    if (sql.includes('SELECT * FROM products')) {
      let result = [...store.products];
      let paramIdx = 0;

      if (sql.includes('LOWER(category) = LOWER(?)')) {
        const cat = params[paramIdx++];
        result = result.filter(p => p.category.toLowerCase() === String(cat).toLowerCase());
      }

      if (sql.includes('LOWER(name) LIKE ?')) {
        const term = String(params[paramIdx] || '').replace(/%/g, '').toLowerCase();
        paramIdx += 3; // consume 3 search params
        if (term) {
          result = result.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.description.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term)
          );
        }
      }

      if (sql.includes('ORDER BY price ASC')) {
        result.sort((a, b) => a.price - b.price);
      } else if (sql.includes('ORDER BY price DESC')) {
        result.sort((a, b) => b.price - a.price);
      } else if (sql.includes('ORDER BY rating DESC')) {
        result.sort((a, b) => b.rating - a.rating);
      } else {
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      }

      return result;
    }

    if (sql.includes('SELECT * FROM orders WHERE userId = ?')) {
      const userId = params[0];
      let result = store.orders.filter(o => o.userId === userId);
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return result;
    }

    return [];
  }

  run(...params) {
    const sql = this.sql;

    if (sql.includes('INSERT INTO users')) {
      let obj;
      if (params.length === 1 && typeof params[0] === 'object') {
        obj = params[0];
      } else {
        obj = {
          id: params[0],
          name: params[1],
          email: params[2],
          passwordHash: params[3],
          address: params[4] || '',
          createdAt: new Date().toISOString()
        };
      }
      store.users.push(obj);
      saveToDisk();
      return { changes: 1 };
    }

    if (sql.includes('INSERT INTO products')) {
      let prod;
      if (params.length === 1 && typeof params[0] === 'object') {
        prod = params[0];
      } else {
        prod = {
          id: params[0],
          name: params[1],
          category: params[2],
          price: params[3],
          originalPrice: params[4],
          rating: params[5],
          reviewsCount: params[6],
          stock: params[7],
          image: params[8],
          description: params[9],
          fastDelivery: params[10],
          specs: params[11]
        };
      }
      store.products.push(prod);
      saveToDisk();
      return { changes: 1 };
    }

    if (sql.includes('UPDATE products SET stock = stock - ?')) {
      const deduction = params[0];
      const id = params[1];
      const prod = store.products.find(p => p.id === id);
      if (prod && prod.stock >= deduction) {
        prod.stock -= deduction;
        saveToDisk();
        return { changes: 1 };
      }
      return { changes: 0 };
    }

    if (sql.includes('INSERT INTO orders')) {
      const orderObj = {
        id: params[0],
        userId: params[1],
        items: params[2],
        totalAmount: params[3],
        shippingFee: params[4],
        status: 'Processing',
        shippingAddress: params[5],
        paymentMethod: params[6],
        createdAt: new Date().toISOString()
      };
      store.orders.push(orderObj);
      saveToDisk();
      return { changes: 1 };
    }

    return { changes: 0 };
  }
}

const db = {
  pragma: () => {},
  exec: () => {},
  prepare: (sql) => new Statement(sql),
  transaction: (fn) => (...args) => {
    const res = fn(...args);
    saveToDisk();
    return res;
  }
};

export default db;
