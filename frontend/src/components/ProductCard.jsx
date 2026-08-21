import React, { useState, useRef } from 'react';
import { Star, ShoppingCart, Plus, Minus, Zap, Eye, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onQuickView }) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  
  // 3D Tilt State
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const cartItem = cartItems.find(item => item.id === product.id);
  const itemQty = cartItem ? cartItem.quantity : 0;

  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Handle 3D Perspective Tilt on Mouse Move
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = ((y - centerY) / centerY) * -12; // tilt angle
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className="perspective-1000 w-full h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        }}
        className="transform-style-3d group relative glass-card rounded-2xl p-4 flex flex-col justify-between h-full border border-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 shadow-xl overflow-hidden"
      >
        {/* Background Radial Glow on Hover */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" />

        <div>
          {/* Top Badges */}
          <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
            {discountPercent > 0 ? (
              <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-[11px] font-black px-2.5 py-1 rounded-lg shadow-sm uppercase tracking-wider">
                -{discountPercent}% OFF
              </span>
            ) : (
              <span className="bg-slate-800 text-slate-300 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                {product.category}
              </span>
            )}

            {product.fastDelivery ? (
              <span className="flex items-center gap-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-glow-emerald">
                <Zap className="w-3 h-3 fill-emerald-400" /> 15 MIN
              </span>
            ) : null}
          </div>

          {/* Product Thumbnail Container with 3D Depth */}
          <div 
            onClick={() => onQuickView(product)}
            className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-900/80 mb-4 cursor-pointer group-hover:shadow-glow-cyan transition-all transform group-hover:translate-z-6"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />

            {/* Hover Quick View Overlay */}
            <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-slate-900/90 text-cyan-400 text-xs font-bold px-3 py-1.5 rounded-xl border border-cyan-500/40 flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <Eye className="w-3.5 h-3.5" /> Quick View
              </span>
            </div>
          </div>

          {/* Title & Ratings */}
          <div className="space-y-1.5 text-left mb-4">
            <h3 
              onClick={() => onQuickView(product)}
              className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-2 cursor-pointer leading-snug"
            >
              {product.name}
            </h3>

            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 font-extrabold px-1.5 py-0.5 rounded border border-amber-500/20">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-slate-400">({product.reviewsCount || 120} reviews)</span>
            </div>
          </div>
        </div>

        {/* Footer: Price & Add to Cart Stepper */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 relative z-10">
          
          {/* Pricing */}
          <div className="flex flex-col text-left">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-slate-100 tracking-tight">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold">In Stock ({product.stock})</span>
          </div>

          {/* Stepper / Add Button */}
          {itemQty > 0 ? (
            <div className="flex items-center bg-slate-900 border border-cyan-500/50 rounded-xl p-1 shadow-glow-cyan">
              <button
                onClick={() => updateQuantity(product.id, -1)}
                className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 flex items-center justify-center transition-colors"
                title="Decrease"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-xs font-black text-slate-100">
                {itemQty}
              </span>
              <button
                onClick={() => updateQuantity(product.id, 1)}
                className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 flex items-center justify-center transition-colors"
                title="Increase"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product, 1)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-3.5 py-2.5 rounded-xl shadow-glow-gold flex items-center gap-1.5 transition-all transform hover:scale-105 active:scale-95"
            >
              <ShoppingCart className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Add</span>
            </button>
          )}

        </div>
      </div>
    </div>
  );
}
