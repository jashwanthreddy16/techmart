import React from 'react';
import { X, Trash2, Bookmark, Plus, Minus, ArrowRight, ShoppingCart, Zap, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onProceedToCheckout }) {
  const {
    cartItems,
    savedForLater,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    toggleItemCheck,
    toggleAllChecks,
    saveForLater,
    moveToCartFromSaved,
    removeFromSaved,
    checkedItemCount,
    subtotal,
    originalSubtotal,
    savings,
    shippingFee,
    tax,
    grandTotal,
    freeShippingProgress,
    amountNeededForFreeShipping,
  } = useCart();

  if (!isCartOpen) return null;

  const allChecked = cartItems.length > 0 && cartItems.every(i => i.checked !== false);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-4xl glass-modal border-l border-slate-700/80 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h2 className="text-xl font-black text-slate-100">Shopping Cart</h2>
                <p className="text-xs text-slate-400">
                  Two-Column Quick Checkout ({cartItems.length} items)
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-slate-900/90 px-6 py-3 border-b border-slate-800 text-left">
            <div className="flex items-center justify-between text-xs font-semibold mb-1">
              <span className="flex items-center gap-1 text-cyan-400">
                <Zap className="w-3.5 h-3.5 fill-cyan-400" />
                {amountNeededForFreeShipping === 0 ? (
                  <strong className="text-emerald-400 font-bold">🎉 Congratulations! You qualify for FREE Delivery!</strong>
                ) : (
                  <span>Add <strong className="text-amber-400">${amountNeededForFreeShipping.toFixed(2)}</strong> more for FREE Shipping!</span>
                )}
              </span>
              <span className="text-slate-400">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Body: Two-Column Amazon Layout */}
          <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            
            {/* Left Column: Cart Items & Saved For Later List */}
            <div className="lg:col-span-8 space-y-6">
              
              {cartItems.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-300">Your TechMart Cart is Empty</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Discover latest electronics, gadgets, sneakers, and groceries with 15-minute quick delivery.
                  </p>
                </div>
              ) : (
                <div>
                  {/* Checklist Header */}
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800 text-xs font-semibold text-slate-400">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-slate-200">
                      <input
                        type="checkbox"
                        checked={allChecked}
                        onChange={(e) => toggleAllChecks(e.target.checked)}
                        className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-cyan-500/30"
                      />
                      <span>Select All Items ({cartItems.length})</span>
                    </label>
                    <span>Price</span>
                  </div>

                  {/* Item List */}
                  <div className="divide-y divide-slate-800/80">
                    {cartItems.map((item) => (
                      <div key={item.id} className="py-4 flex gap-4 items-start group">
                        
                        {/* Checkbox */}
                        <input
                          type="checkbox"
                          checked={item.checked !== false}
                          onChange={() => toggleItemCheck(item.id)}
                          className="mt-2 w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-cyan-500/30 cursor-pointer"
                        />

                        {/* Image */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xl border border-slate-800 bg-slate-900"
                        />

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-1">
                            {item.name}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">Category: {item.category}</p>
                          <p className="text-[11px] text-emerald-400 font-semibold mt-1">In Stock • Eligible for 15-Min Delivery</p>

                          {/* Stepper & Actions */}
                          <div className="flex items-center gap-4 mt-3">
                            <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg p-1">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold text-slate-100">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => saveForLater(item)}
                              className="text-xs font-semibold text-slate-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
                            >
                              <Bookmark className="w-3.5 h-3.5" /> Save for Later
                            </button>

                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-xs font-semibold text-slate-400 hover:text-rose-400 flex items-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <span className="text-base font-black text-slate-100">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                          <span className="block text-[11px] text-slate-400">
                            ${item.price.toFixed(2)} ea
                          </span>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Saved For Later Section */}
              {savedForLater.length > 0 && (
                <div className="pt-6 border-t border-slate-800">
                  <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-3">
                    <Bookmark className="w-4 h-4" /> Saved for Later ({savedForLater.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {savedForLater.map((item) => (
                      <div key={item.id} className="glass-card p-3 rounded-xl flex gap-3 items-center">
                        <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-200 truncate">{item.name}</p>
                          <p className="text-xs text-amber-400 font-bold">${item.price.toFixed(2)}</p>
                          <div className="flex items-center gap-3 mt-1 text-[11px]">
                            <button
                              onClick={() => moveToCartFromSaved(item)}
                              className="text-cyan-400 hover:underline font-semibold"
                            >
                              Move to Cart
                            </button>
                            <button
                              onClick={() => removeFromSaved(item.id)}
                              className="text-slate-500 hover:text-rose-400"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Sticky Amazon Buy Box */}
            <div className="lg:col-span-4">
              <div className="sticky top-0 glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
                
                <h3 className="text-base font-black text-slate-100 pb-2 border-b border-slate-800">
                  Order Summary
                </h3>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Items Subtotal ({checkedItemCount}):</span>
                    <span className="font-semibold text-slate-100">${subtotal.toFixed(2)}</span>
                  </div>

                  {savings > 0 && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Instant Tech Savings:</span>
                      <span>-${savings.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-300">
                    <span>Estimated Shipping:</span>
                    <span>{shippingFee === 0 ? <strong className="text-emerald-400 uppercase">FREE</strong> : `$${shippingFee.toFixed(2)}`}</span>
                  </div>

                  <div className="flex justify-between text-slate-300">
                    <span>Estimated Tax (8%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-100">Order Total:</span>
                    <span className="text-2xl font-black text-amber-400">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button
                  disabled={checkedItemCount === 0}
                  onClick={() => {
                    setIsCartOpen(false);
                    onProceedToCheckout();
                  }}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-slate-950 font-black py-3.5 rounded-xl shadow-glow-gold flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer mt-4"
                >
                  <span>Proceed to Checkout ({checkedItemCount})</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>

                <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>256-Bit SSL Encrypted Safe Checkout</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
