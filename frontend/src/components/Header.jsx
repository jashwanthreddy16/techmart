import React, { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, Zap, User, LogOut, Package, ChevronDown, Sparkles, X, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header({ 
  searchQuery, 
  setSearchQuery, 
  selectedCategory, 
  setSelectedCategory,
  categories,
  products = [],
  onSelectProduct,
  onOpenOrders
}) {
  const { totalItemCount, setIsCartOpen, badgeAnimating } = useCart();
  const { user, openAuthModal, logout } = useAuth();
  
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchRef = useRef(null);

  // Filter recommendations for instant search
  const suggestions = searchQuery.trim().length > 0 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowAutocomplete(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800 shadow-2xl">
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 text-xs py-1.5 px-4 text-center border-b border-cyan-500/20 text-slate-300 flex items-center justify-center gap-3">
        <span className="flex items-center gap-1 text-cyan-400 font-semibold animate-pulse">
          <Zap className="w-3.5 h-3.5 fill-cyan-400" /> Hyperfast Speed Delivery
        </span>
        <span className="hidden sm:inline text-slate-400">|</span>
        <span className="hidden sm:inline">Get FREE shipping on all orders over <strong className="text-amber-400">$99</strong>!</span>
        <span className="bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-cyan-500/30">
          EXPRESS TECH
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <a href="#" className="group flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 p-0.5 shadow-glow-cyan transform group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 bg-clip-text text-transparent text-2xl font-black font-sans tracking-wider">
                TechMart
              </span>
              <span className="text-[10px] tracking-widest text-slate-400 -mt-1 font-semibold uppercase">
                Quick Commerce
              </span>
            </div>
          </a>
          
          {/* Fast Delivery Badge */}
          <div className="hidden lg:flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs px-3 py-1.5 rounded-full font-medium shadow-glow-emerald">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>⚡ 15-Min Delivery</span>
          </div>
        </div>

        {/* Search Bar with Autocomplete */}
        <div ref={searchRef} className="relative flex-1 max-w-2xl hidden md:block">
          <div className="flex items-center rounded-xl bg-slate-900/90 border border-slate-700/80 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/30 transition-all duration-300 overflow-hidden shadow-inner">
            
            {/* Category Dropdown Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-800 text-slate-300 text-xs font-semibold px-3 py-3 border-r border-slate-700 focus:outline-none cursor-pointer hover:bg-slate-700/70 transition-colors"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900 text-slate-200">
                  {cat}
                </option>
              ))}
            </select>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search products, laptops, accessories, groceries..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAutocomplete(true);
              }}
              onFocus={() => setShowAutocomplete(true)}
              className="w-full bg-transparent px-4 py-2.5 text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
            />

            {/* Clear Button */}
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-slate-200 p-1 mr-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Search Button */}
            <button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-3 transition-colors flex items-center justify-center">
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Instant Autocomplete Suggestions Modal */}
          {showAutocomplete && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 glass-modal rounded-xl border border-slate-700/80 shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                Instant Matching Products
              </div>
              <div className="divide-y divide-slate-800/60">
                {suggestions.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      onSelectProduct(product);
                      setShowAutocomplete(false);
                    }}
                    className="p-3 hover:bg-slate-800/80 cursor-pointer flex items-center gap-3 transition-colors group"
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-10 h-10 object-cover rounded-lg border border-slate-700 group-hover:scale-105 transition-transform" 
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-400 truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-slate-400 flex items-center gap-2">
                        <span>{product.category}</span>
                        <span>•</span>
                        <span className="text-amber-400 font-semibold">${product.price.toFixed(2)}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Actions (Auth State & Cart) */}
        <div className="flex items-center gap-3">
          
          {/* User Auth Dropdown */}
          <div className="relative">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 glass-panel hover:bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-xl text-sm font-medium transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline text-slate-200 max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {/* Account Menu Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 glass-modal rounded-xl border border-slate-700/80 shadow-2xl p-2 z-50 animate-in fade-in duration-150">
                    <div className="px-3 py-2 border-b border-slate-800">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-slate-100 truncate">{user.email}</p>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          onOpenOrders();
                        }}
                        className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 rounded-lg flex items-center gap-2 transition-colors"
                      >
                        <Package className="w-4 h-4" /> My Orders & Receipts
                      </button>
                    </div>
                    <div className="pt-1 border-t border-slate-800">
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full text-left px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg flex items-center gap-2 transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="flex items-center gap-2 glass-panel hover:bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:text-cyan-400 transition-colors shadow-sm"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span>Sign In</span>
              </button>
            )}
          </div>

          {/* Sticky 3D Shopping Cart Pill */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="group relative flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-glow-gold transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 stroke-[2.5]" />
              {/* Badge Physics Animation */}
              {totalItemCount > 0 && (
                <span className={`absolute -top-3 -right-3 bg-cyan-400 text-slate-950 font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md ${badgeAnimating ? 'animate-cart-bounce' : ''}`}>
                  {totalItemCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-extrabold text-sm tracking-wide">
              Cart
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
