# ⚡ TechMart - Production-Ready Quick-Commerce E-Commerce Web Application
> **Modern 15-minute quick-commerce UI & feature-rich shopping experience.**

---

## 🌟 Key Highlights & Design System

### 1. Visual & 3D Interactive Design System
- **Theme & Color Palette:** Slate Dark baseline (`#0F172A`) accented with high-contrast Gold (`#F59E0B`), Neon Emerald (`#10B981`), and Electric Cyan (`#06B6D4`).
- **Multi-Layer Glassmorphism:** Custom `backdrop-blur-xl`, semi-transparent glass cards (`bg-slate-900/80`), soft box-shadows, and neon glow effects.
- **Interactive 3D Perspective Tilt Cards:** Products feature real-time multi-layer perspective mouse tilt (`rotateX`, `rotateY`, `scale-105`, `translateZ`) for dynamic depth.
- **Animated Cart Physics:** Floating badge counter physics bounce when items are added to cart.
- **Fluid Drawer & Modal Physics:** Smooth cubic-bezier slide-in drawers, product pop-outs, and order progress indicators.

---

## 🚀 Core Features

### Frontend UI & User Experience (React + Tailwind CSS)
1. **Header & Navigation Bar:**
   - Brand logo with glowing gradient text (`TechMart`).
   - Feature-rich search bar with instant autocomplete drop-down & category filter drop-down.
   - Quick delivery pill (`⚡ 15-Min Delivery Available`).
   - User Auth dropdown and sticky 3D Shopping Cart pill with real-time item counter.
2. **Product Catalog & Category Filtering:**
   - Category chips (*Electronics, Fashion, Home, Groceries*).
   - Sorting options (*Popularity, Rating, Price: Low to High, Price: High to Low*).
   - Instant Add to Cart / Quantity Stepper (`- 1 +`).
3. **Dedicated Product Showcase Modal:**
   - Product image zoom, stock availability badge, customer rating breakdown, and instant "Buy Now" triggers.
4. **Two-Column Cart Slide Drawer:**
   - **Left Column:** Item selection checklist, quantity updater, item delete, and "Save for Later" list.
   - **Right Column Sticky Buy Box:** Free delivery progress bar, subtotal, tax/discount calculation, and "Proceed to Checkout".
5. **Multi-Step Checkout & Printable Invoice:**
   - Shipping address entry → Payment selection (Mock Credit Card with live visualization, UPI QR, Cash on Delivery) → Order confirmation with celebratory confetti.
   - Printable / Downloadable Tax Invoice Receipt generator.
6. **Authentication & Order History:**
   - Glassmorphic Login & Sign-Up modal with JWT session persistence.
   - "My Orders" history viewer with status tracking timeline and receipt lookup.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS v3, Lucide React Icons, Canvas Confetti |
| **Backend** | Node.js, Express.js, CORS, Dotenv |
| **Database** | Pure JS Persistent Database, auto-migration & seed script (`seed.js`) |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`), Password Hashing (`bcryptjs`) |

---

## 🔌 RESTful API Documentation

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user account | No |
| `POST` | `/api/auth/login` | Authenticate user & receive JWT token | No |
| `GET` | `/api/auth/me` | Fetch current user profile details | Yes (Bearer Token) |
| `GET` | `/api/products` | Fetch catalog (supports `?q=`, `?category=`, `?sort=`) | No |
| `GET` | `/api/products/:id` | Fetch detailed product by ID | No |
| `POST` | `/api/orders` | Validate inventory stock, calculate total, place order | Yes (Bearer Token) |
| `GET` | `/api/orders/user/:userId` | Fetch past orders for logged in user | Yes (Bearer Token) |

---

## 💻 Local Setup & Execution Guide

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Step 1: Clone & Setup Backend
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Seed database with 12 initial products
npm run seed

# Start Express server (runs on http://localhost:5000)
npm start
```

### Step 2: Setup Frontend
```bash
# In a new terminal window, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server (runs on http://localhost:3000)
npm run dev
```

### Step 3: Access Application
Open your browser and navigate to **`http://localhost:3000`**.

---

## 📜 Seed Data Overview
The included `seed.js` script populates 12 diverse tech & lifestyle items:
1. Sony WH-1000XM5 Wireless Headphones (Electronics)
2. Apple MacBook Pro 16" M3 Max (Electronics)
3. Samsung Galaxy Watch 6 Classic LTE (Electronics)
4. Urban Tech Cyberpunk Backpack (Fashion)
5. Minimalist Neon Horizon Sneakers (Fashion)
6. Smart Ambient RGB Prism Light Bar (Home)
7. Espresso Artisan Barista Coffee Machine (Home)
8. Organic Matcha Green Tea Powder (Groceries)
9. Cold Pressed Organic Extra Virgin Olive Oil (Groceries)
10. Ergonomic Mesh 3D Executive Chair (Home)
11. Smart OLED 4K Quantum Gaming Monitor 32" (Electronics)
12. Artisan Dark Roast Single-Origin Coffee Beans (Groceries)
