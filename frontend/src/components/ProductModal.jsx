import React, { useState } from 'react';
import { X, Star, Zap, ShoppingCart, ShieldCheck, Truck, ArrowRight, Check, ThumbsUp } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductModal({ product, onClose, onBuyNow }) {
  if (!product) return null;

  const { addToCart } = useCart();
  const [selectedQty, setSelectedQty] = useState(1);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'specs' | 'reviews'

  const specs = typeof product.specs === 'string' ? JSON.parse(product.specs || '{}') : (product.specs || {});
  
  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, selectedQty);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedQty);
    onClose();
    if (onBuyNow) onBuyNow();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] glass-modal rounded-3xl border border-slate-700/80 shadow-2xl overflow-y-auto divide-y divide-slate-800">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Image Showcase */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center group">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {discountPercent > 0 && (
                <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-lg shadow-md uppercase">
                  Save {discountPercent}%
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex items-center gap-2 text-xs text-slate-300">
                <Truck className="w-4 h-4 text-cyan-400" />
                <span>Dispatch in 15 mins</span>
              </div>
              <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>1 Year Tech Warranty</span>
              </div>
            </div>
          </div>

          {/* Details & Buy Box */}
          <div className="md:col-span-6 space-y-5 text-left">
            <div>
              <span className="bg-slate-800 text-cyan-400 text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                {product.category}
              </span>
              <h2 className="text-2xl font-black text-slate-100 mt-2 leading-snug">
                {product.name}
              </h2>
            </div>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 font-extrabold px-2 py-0.5 rounded border border-amber-500/20">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-slate-400">based on 1,420 customer reviews</span>
            </div>

            {/* Price Box */}
            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-100">${product.price.toFixed(2)}</span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-slate-500 line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                  <Check className="w-3.5 h-3.5" /> In Stock ({product.stock} items ready to ship)
                </span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Qty:</span>
                <select
                  value={selectedQty}
                  onChange={(e) => setSelectedQty(Number(e.target.value))}
                  className="bg-slate-800 text-slate-100 text-sm font-bold border border-slate-700 px-3 py-1.5 rounded-xl focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 10].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-sm leading-relaxed">
              {product.description}
            </p>

            {/* CTA Triggers */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-cyan-500/40 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-glow-cyan"
              >
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3.5 px-4 rounded-xl shadow-glow-gold flex items-center justify-center gap-2 transition-all transform active:scale-95"
              >
                <span>Buy Now</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>

          </div>

        </div>

        {/* Tabbed Specs & Customer Reviews */}
        <div className="p-6 sm:p-8 text-left">
          
          <div className="flex items-center gap-4 border-b border-slate-800 pb-3 mb-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`text-sm font-bold pb-2 transition-colors border-b-2 ${
                activeTab === 'overview' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Key Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`text-sm font-bold pb-2 transition-colors border-b-2 ${
                activeTab === 'reviews' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Customer Reviews ({product.reviewsCount || 120})
            </button>
          </div>

          {activeTab === 'overview' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.keys(specs).length > 0 ? (
                Object.entries(specs).map(([key, val]) => (
                  <div key={key} className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
                      {key}
                    </span>
                    <span className="text-sm font-bold text-slate-200">{String(val)}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400 col-span-3">Official manufacturer warranty & standard specifications included.</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center text-xs">
                      JD
                    </div>
                    <span className="text-sm font-bold text-slate-200">Alex R.</span>
                    <span className="text-xs text-slate-500">Verified Purchaser</span>
                  </div>
                  <div className="flex text-amber-400 text-xs">★★★★★</div>
                </div>
                <p className="text-xs text-slate-300">"Incredible quality! Ordered at 2 PM and delivered by TechMart express fleet in 12 minutes flat. Highly recommend TechMart!"</p>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
