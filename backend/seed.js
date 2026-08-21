import db, { initDb } from './db.js';

initDb();

const initialProducts = [
  {
    id: 'prod-1',
    name: 'Sony WH-1000XM5 Wireless ANC Headphones',
    category: 'Electronics',
    price: 349.99,
    originalPrice: 399.99,
    rating: 4.9,
    reviewsCount: 1420,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description: 'Industry-leading noise canceling with two processors and eight microphones for unprecedented sound quality and crystal-clear hands-free calling.',
    fastDelivery: 1,
    specs: JSON.stringify({ battery: '30 Hrs', driver: '30mm', weight: '250g', color: 'Midnight Black' })
  },
  {
    id: 'prod-2',
    name: 'Apple MacBook Pro 16" M3 Max (36GB / 1TB)',
    category: 'Electronics',
    price: 2499.00,
    originalPrice: 2699.00,
    rating: 4.9,
    reviewsCount: 890,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    description: 'Blazing fast Apple M3 Max chip with 16-core CPU and 40-core GPU. Liquid Retina XDR display with up to 22 hours of battery life.',
    fastDelivery: 1,
    specs: JSON.stringify({ ram: '36GB Unified', storage: '1TB SSD', display: '16.2-inch XDR' })
  },
  {
    id: 'prod-3',
    name: 'Samsung Galaxy Watch 6 Classic LTE',
    category: 'Electronics',
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.7,
    reviewsCount: 640,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description: 'Classic rotating bezel design with advanced sleep coaching, ECG tracking, heart rate zones, and seamless Galaxy ecosystem sync.',
    fastDelivery: 1,
    specs: JSON.stringify({ display: '1.5-inch Super AMOLED', connectivity: '4G LTE / WiFi / Bluetooth' })
  },
  {
    id: 'prod-4',
    name: 'Urban Tech Cyberpunk Waterproof Backpack',
    category: 'Fashion',
    price: 89.95,
    originalPrice: 119.95,
    rating: 4.8,
    reviewsCount: 410,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description: 'Ergonomic cyberpunk commuter backpack with integrated USB-C charging port, anti-theft TSA combination lock, and multi-layer shockproof compartment.',
    fastDelivery: 1,
    specs: JSON.stringify({ capacity: '25L', material: 'Waterproof Oxford TPU', laptopFit: 'Up to 17-inch' })
  },
  {
    id: 'prod-5',
    name: 'Minimalist Matte Neon Horizon Sneakers',
    category: 'Fashion',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.6,
    reviewsCount: 325,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-lightweight breathable mesh running sneakers featuring cloud-foam responsive cushioning and dynamic high-grip neon cyan rubber outsoles.',
    fastDelivery: 1,
    specs: JSON.stringify({ style: 'Athletic Streetwear', sole: 'Air-Cushioned EVA', closure: 'Lace-Up' })
  },
  {
    id: 'prod-6',
    name: 'Smart Ambient RGB Prism Light Bar',
    category: 'Home',
    price: 69.99,
    originalPrice: 89.99,
    rating: 4.8,
    reviewsCount: 512,
    stock: 60,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    description: 'Immersive smart backlight system that syncs with music, movies, and gaming setups via Alexa, Google Home, or mobile app control.',
    fastDelivery: 1,
    specs: JSON.stringify({ power: '18W', colors: '16 Million RGB', voiceControl: 'Alexa / Google Assistant' })
  },
  {
    id: 'prod-7',
    name: 'Espresso Artisan Barista Coffee Machine',
    category: 'Home',
    price: 499.00,
    originalPrice: 599.00,
    rating: 4.9,
    reviewsCount: 780,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebe02f2a698?auto=format&fit=crop&w=800&q=80',
    description: 'Professional 19-bar pressure Italian pump espresso maker with integrated conical burr grinder and steam wand for silky microfoam milk texturing.',
    fastDelivery: 0,
    specs: JSON.stringify({ pressure: '19 Bar', tankCapacity: '2.0L', grinder: '15 Grind Settings' })
  },
  {
    id: 'prod-8',
    name: 'Organic Matcha Green Tea Powder (Premium Grade)',
    category: 'Groceries',
    price: 24.99,
    originalPrice: 32.99,
    rating: 4.9,
    reviewsCount: 1890,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    description: '100% Ceremonial grade stone-ground Japanese Uji matcha rich in L-theanine and antioxidants for calm sustained energy without jitters.',
    fastDelivery: 1,
    specs: JSON.stringify({ weight: '100g', origin: 'Kyoto, Japan', grade: 'First Harvest Ceremonial' })
  },
  {
    id: 'prod-9',
    name: 'Cold Pressed Organic Extra Virgin Olive Oil',
    category: 'Groceries',
    price: 19.50,
    originalPrice: 24.50,
    rating: 4.8,
    reviewsCount: 940,
    stock: 80,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    description: 'Single-estate early harvest cold-pressed extra virgin olive oil from Tuscan groves, offering rich peppery notes and high polyphenols.',
    fastDelivery: 1,
    specs: JSON.stringify({ volume: '750ml', acidity: '< 0.3%', processing: 'Cold-Extracted' })
  },
  {
    id: 'prod-10',
    name: 'Ergonomic Mesh 3D Dynamic Executive Chair',
    category: 'Home',
    price: 279.00,
    originalPrice: 349.00,
    rating: 4.7,
    reviewsCount: 310,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=800&q=80',
    description: 'Breathable full mesh desk chair with 4D dynamic lumbar support, adjustable headrest, and 135-degree recline mechanism.',
    fastDelivery: 0,
    specs: JSON.stringify({ weightCapacity: '150kg', armrest: '4D Adjustable', certification: 'BIFMA Certified' })
  },
  {
    id: 'prod-11',
    name: 'Smart OLED 4K Quantum Gaming Monitor 32"',
    category: 'Electronics',
    price: 899.99,
    originalPrice: 1099.99,
    rating: 4.9,
    reviewsCount: 450,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    description: '32-inch 4K QD-OLED curved gaming panel with sub-0.03ms response time, 240Hz refresh rate, and HDR True Black 400 certification.',
    fastDelivery: 1,
    specs: JSON.stringify({ refreshRate: '240Hz', resolution: '3840 x 2160', panel: 'Quantum Dot OLED' })
  },
  {
    id: 'prod-12',
    name: 'Artisan Dark Roast Single-Origin Arabica Coffee Beans',
    category: 'Groceries',
    price: 16.99,
    originalPrice: 21.99,
    rating: 4.9,
    reviewsCount: 2100,
    stock: 120,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
    description: 'Freshly small-batch roasted specialty coffee beans with rich dark chocolate, toasted hazelnut, and smooth subtle caramel undertones.',
    fastDelivery: 1,
    specs: JSON.stringify({ weight: '450g', roast: 'Dark Roast', origin: 'Ethiopian Yirgacheffe' })
  }
];

export function seedProducts() {
  const checkStmt = db.prepare('SELECT COUNT(*) as count FROM products');
  const result = checkStmt.get();
  
  if (result.count > 0) {
    console.log(`📦 Database already seeded with ${result.count} products.`);
    return;
  }

  const insertStmt = db.prepare(`
    INSERT INTO products (id, name, category, price, originalPrice, rating, reviewsCount, stock, image, description, fastDelivery, specs)
    VALUES (@id, @name, @category, @price, @originalPrice, @rating, @reviewsCount, @stock, @image, @description, @fastDelivery, @specs)
  `);

  const seedTransaction = db.transaction((products) => {
    for (const prod of products) {
      insertStmt.run(prod);
    }
  });

  seedTransaction(initialProducts);
  console.log(`✅ Successfully seeded ${initialProducts.length} TechMart products into SQLite database.`);
}

seedProducts();
