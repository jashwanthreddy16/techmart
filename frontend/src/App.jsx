import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import InvoiceModal from './components/InvoiceModal';
import AuthModal from './components/AuthModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { api } from './services/api';
import { Sparkles, Zap, ShieldCheck, Github, ExternalLink } from 'lucide-react';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Groceries'];

function AppContent() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('popular');

  // Modal States
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);

  // Fetch products from Express API
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getProducts(searchQuery, selectedCategory, sortOption);
      setProducts(res.products || []);
    } catch (err) {
      console.error('Failed to load products from API:', err);
      setError('Could not connect to TechMart API server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, selectedCategory, sortOption]);

  const scrollToCatalog = () => {
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between relative text-slate-100 bg-slate-950">
      
      {/* Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={CATEGORIES}
        products={products}
        onSelectProduct={(product) => setQuickViewProduct(product)}
        onOpenOrders={() => setIsOrderHistoryOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Blinkit Quick Commerce Banner */}
        <Banner onExploreClick={scrollToCatalog} />

        {/* Catalog Filter & Sorting */}
        <div id="catalog-section">
          <CategoryFilter
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortOption={sortOption}
            setSortOption={setSortOption}
            totalResults={products.length}
          />
        </div>

        {/* Product Grid / Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-12">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="glass-card rounded-2xl p-4 h-80 animate-pulse flex flex-col justify-between">
                <div className="w-full h-40 bg-slate-800/60 rounded-xl" />
                <div className="space-y-2 mt-4">
                  <div className="h-4 bg-slate-800/60 rounded w-3/4" />
                  <div className="h-3 bg-slate-800/60 rounded w-1/2" />
                </div>
                <div className="h-8 bg-slate-800/60 rounded-xl mt-4" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="glass-panel p-8 rounded-3xl border border-rose-500/30 text-center max-w-md mx-auto my-12 space-y-3">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto font-bold text-xl">
              !
            </div>
            <h3 className="text-lg font-bold text-slate-100">{error}</h3>
            <p className="text-xs text-slate-400">Ensure backend Express server is running on port 5000.</p>
            <button
              onClick={fetchProducts}
              className="bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold px-4 py-2 rounded-xl text-xs"
            >
              Retry Connection
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="glass-panel p-12 rounded-3xl text-center max-w-md mx-auto my-12 space-y-3">
            <h3 className="text-lg font-bold text-slate-200">No Products Found</h3>
            <p className="text-xs text-slate-400">Try adjusting your search keywords or category filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="bg-cyan-500 text-slate-950 font-black px-4 py-2 rounded-xl text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="glass-panel border-t border-slate-800/80 mt-16 py-8 px-4 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-200">TechMart Quick Commerce</span>
            <span>• Premium Store</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-emerald-400 flex items-center gap-1 font-semibold">
              <Zap className="w-3.5 h-3.5 fill-emerald-400" /> React 18 + Vite + Tailwind CSS + SQLite
            </span>
          </div>
        </div>
      </footer>

      {/* Slide Drawers & Modals */}
      {quickViewProduct && (
        <ProductModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onBuyNow={() => setIsCheckoutOpen(true)}
        />
      )}

      <CartDrawer
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={(order) => setInvoiceOrder(order)}
      />

      {invoiceOrder && (
        <InvoiceModal
          order={invoiceOrder}
          onClose={() => setInvoiceOrder(null)}
        />
      )}

      <AuthModal />

      <OrderHistoryModal
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
        onViewInvoice={(order) => setInvoiceOrder(order)}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
