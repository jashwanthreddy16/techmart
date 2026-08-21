import React, { useState, useEffect } from 'react';
import { X, Package, Clock, CheckCircle, FileText, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function OrderHistoryModal({ isOpen, onClose, onViewInvoice }) {
  if (!isOpen) return null;

  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      api.getUserOrders(user.id)
        .then(res => setOrders(res.orders || []))
        .catch(err => setError('Failed to load order history.'))
        .finally(() => setLoading(false));
    }
  }, [user]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl glass-modal rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden text-left">
        
        {/* Header */}
        <div className="p-6 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-100">My Orders & Receipts</h2>
              <p className="text-xs text-slate-400">View past orders and generate tax invoices</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
          
          {loading ? (
            <div className="text-center py-12 text-slate-400 text-xs font-semibold">
              Loading order records...
            </div>
          ) : error ? (
            <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold rounded-xl">
              {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Package className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-base font-bold text-slate-300">No Past Orders Found</h3>
              <p className="text-xs text-slate-500">Your completed order history will appear here.</p>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3 text-xs">
                  <div>
                    <span className="text-slate-400">Order ID: </span>
                    <strong className="text-cyan-400 font-mono font-bold">{order.id}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold px-2.5 py-0.5 rounded-full text-[11px] flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> {order.status}
                    </span>
                    <span className="text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs">
                      <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg border border-slate-800" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-200 truncate">{item.name}</p>
                        <p className="text-slate-400">Qty: {item.quantity} • ${item.price.toFixed(2)} ea</p>
                      </div>
                      <span className="font-bold text-slate-100">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Actions */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">Total Paid: </span>
                    <strong className="text-sm font-black text-amber-400">${order.totalAmount.toFixed(2)}</strong>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onViewInvoice(order);
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-bold px-3.5 py-2 rounded-xl border border-cyan-500/30 flex items-center gap-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" /> View Invoice
                  </button>
                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}
