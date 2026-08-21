import React from 'react';
import { X, Printer, Download, CheckCircle, Sparkles, FileText, Zap } from 'lucide-react';

export default function InvoiceModal({ order, onClose }) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const address = typeof order.shippingAddress === 'string'
    ? JSON.parse(order.shippingAddress || '{}')
    : (order.shippingAddress || {});

  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl glass-modal rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden text-left">
        
        {/* Header Actions */}
        <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
            <FileText className="w-4 h-4" /> TechMart Tax Invoice Receipt
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print Invoice
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div className="p-8 space-y-6 text-slate-200 print:text-black print:bg-white bg-slate-950/90">
          
          {/* Company & Order Info Header */}
          <div className="flex justify-between items-start border-b border-slate-800 print:border-gray-300 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-cyan-400 print:text-black" />
                <span className="text-2xl font-black tracking-wider text-slate-100 print:text-black">TechMart</span>
              </div>
              <p className="text-xs text-slate-400 print:text-gray-600 mt-1">15-Min Quick Commerce & Electronics Superstore</p>
              <p className="text-xs text-slate-400 print:text-gray-600">GSTIN: 27AAACT9920K1ZX • Support: help@techmart.com</p>
            </div>

            <div className="text-right">
              <span className="inline-block bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-2.5 py-1 rounded-full print:bg-green-100 print:text-green-800">
                PAID & CONFIRMED
              </span>
              <p className="text-xs text-slate-400 print:text-gray-600 mt-2">Invoice #: <strong className="text-slate-200 print:text-black font-mono">{order.id}</strong></p>
              <p className="text-xs text-slate-400 print:text-gray-600">Date: {new Date(order.createdAt || Date.now()).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Billed To / Shipping Address */}
          <div className="grid grid-cols-2 gap-4 text-xs bg-slate-900/50 print:bg-gray-50 p-4 rounded-xl border border-slate-800 print:border-gray-200">
            <div>
              <span className="text-slate-500 font-semibold block uppercase tracking-wider text-[10px]">Customer Details:</span>
              <p className="font-bold text-slate-200 print:text-black mt-0.5">{address.fullName || 'Valued Customer'}</p>
              <p className="text-slate-400 print:text-gray-600">{address.street}, {address.city}, {address.zipCode}</p>
              <p className="text-slate-400 print:text-gray-600">Phone: {address.phone || 'N/A'}</p>
            </div>

            <div>
              <span className="text-slate-500 font-semibold block uppercase tracking-wider text-[10px]">Payment & Delivery:</span>
              <p className="font-bold text-slate-200 print:text-black mt-0.5">Method: {order.paymentMethod || 'Credit Card'}</p>
              <p className="text-slate-400 print:text-gray-600 flex items-center gap-1 mt-0.5">
                <Zap className="w-3.5 h-3.5 text-cyan-400 print:text-black" /> TechMart Express Fleet (15-Min Express)
              </p>
            </div>
          </div>

          {/* Table of Items */}
          <table className="w-full text-xs text-left divide-y divide-slate-800 print:divide-gray-300">
            <thead>
              <tr className="text-slate-400 print:text-gray-600 uppercase text-[10px] tracking-wider">
                <th className="py-2">Item Description</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-right">Unit Price</th>
                <th className="py-2 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 print:divide-gray-200 font-medium">
              {items.map((item, idx) => (
                <tr key={idx} className="py-2">
                  <td className="py-2.5 text-slate-200 print:text-black">{item.name}</td>
                  <td className="py-2.5 text-center text-slate-300 print:text-black">{item.quantity}</td>
                  <td className="py-2.5 text-right text-slate-300 print:text-black">${item.price.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-bold text-slate-100 print:text-black">${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total Breakdown */}
          <div className="pt-4 border-t border-slate-800 print:border-gray-300 flex justify-end">
            <div className="w-64 space-y-1.5 text-xs text-right">
              <div className="flex justify-between text-slate-400 print:text-gray-600">
                <span>Items Total:</span>
                <span className="font-semibold text-slate-200 print:text-black">${(order.totalAmount - (order.shippingFee || 0)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400 print:text-gray-600">
                <span>Express Delivery:</span>
                <span>{order.shippingFee === 0 ? 'FREE' : `$${order.shippingFee?.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm font-black pt-2 border-t border-slate-800 print:border-gray-300 text-amber-400 print:text-black">
                <span>Grand Total Paid:</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 text-center text-[10px] text-slate-500 print:text-gray-500 border-t border-slate-800 print:border-gray-300">
            Thank you for shopping at TechMart! Production-Ready Quick Commerce Application.
          </div>

        </div>
      </div>
    </div>
  );
}
