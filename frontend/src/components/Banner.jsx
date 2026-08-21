import React from 'react';
import { Zap, ShieldCheck, Truck, RefreshCw, ArrowRight } from 'lucide-react';

export default function Banner({ onExploreClick }) {
  return (
    <div className="relative overflow-hidden rounded-3xl glass-panel border border-slate-800 my-6 shadow-2xl">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Heading & Value Props */}
        <div className="lg:col-span-7 space-y-5 text-left">
          
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 text-cyan-300 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider shadow-sm">
            <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            Quick Commerce Tech Superstore
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-100 font-sans leading-tight">
            Instant Tech & Daily Essentials <br className="hidden sm:inline" />
            Delivered in <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 bg-clip-text text-transparent glow-text-cyan">15 Minutes</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Experience massive catalog variety with hyperfast instant delivery. Upgrade your setup with noise-canceling headphones, M3 MacBooks, fresh groceries, and smart gadgets.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button 
              onClick={onExploreClick}
              className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl shadow-glow-cyan flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
            >
              <span>Explore Deals & Catalog</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-slate-900/60 border border-slate-800 px-4 py-3 rounded-xl">
              <Truck className="w-4 h-4 text-amber-400" />
              <span>Free Delivery Over $99</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Showcase Feature Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="glass-card p-4 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold mb-3">
              ⚡
            </div>
            <h3 className="text-sm font-bold text-slate-100">Hyperfast Delivery</h3>
            <p className="text-xs text-slate-400 mt-1">Dispatched from nearest dark store in under 180s.</p>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold mb-3">
              🛡️
            </div>
            <h3 className="text-sm font-bold text-slate-100">Original Warranty</h3>
            <p className="text-xs text-slate-400 mt-1">100% authentic products with manufacturer warranty.</p>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800/80 hover:border-emerald-500/40 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-3">
              💳
            </div>
            <h3 className="text-sm font-bold text-slate-100">Seamless Checkout</h3>
            <p className="text-xs text-slate-400 mt-1">Instant UPI, Card, and Cash on Delivery options.</p>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold mb-3">
              🔄
            </div>
            <h3 className="text-sm font-bold text-slate-100">Easy Returns</h3>
            <p className="text-xs text-slate-400 mt-1">Hassle-free 7-day instant replacements & refunds.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
