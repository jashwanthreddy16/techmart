import React, { useState } from 'react';
import { X, MapPin, CreditCard, CheckCircle2, ShieldCheck, QrCode, Truck, ArrowRight, ArrowLeft, Download, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function CheckoutModal({ isOpen, onClose, onOrderSuccess }) {
  if (!isOpen) return null;

  const { checkedItems, grandTotal, subtotal, shippingFee, tax, clearCart } = useCart();
  const { user, openAuthModal } = useAuth();

  const [step, setStep] = useState(1); // 1: Shipping | 2: Payment | 3: Confirmation
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  // Address State
  const [shippingAddress, setShippingAddress] = useState({
    fullName: user ? user.name : '',
    street: user && user.address ? user.address : '',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    phone: '+1 (555) 234-5678',
  });

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('Credit Card'); // 'Credit Card' | 'UPI' | 'COD'
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4532 •••• •••• 8892',
    cardHolder: user ? user.name : 'ALEX JOHNSON',
    expiry: '12/28',
    cvv: '882',
  });
  const [upiId, setUpiId] = useState('user@upi');

  const handleNextToPayment = (e) => {
    e.preventDefault();
    if (!shippingAddress.fullName || !shippingAddress.street || !shippingAddress.city || !shippingAddress.zipCode) {
      setErrorMessage('Please fill in all required shipping address fields.');
      return;
    }
    setErrorMessage('');
    
    // If not signed in, prompt login
    if (!user) {
      openAuthModal('login');
      return;
    }

    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setErrorMessage('');

    try {
      const orderPayload = {
        items: checkedItems.map(i => ({ id: i.id, quantity: i.quantity })),
        shippingAddress,
        paymentMethod,
      };

      const res = await api.createOrder(orderPayload);
      setCompletedOrder(res.order);
      clearCart();
      setStep(3);

      // Trigger Celebration Confetti Physics
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Order placement failed:', err);
      setErrorMessage(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl glass-modal rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden text-left">
        
        {/* Header with Progress Steps */}
        <div className="p-6 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-100">TechMart Checkout</h2>
            <p className="text-xs text-slate-400">15-Min Quick Delivery Order Processing</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        <div className="bg-slate-900/40 px-6 py-3 border-b border-slate-800 grid grid-cols-3 gap-2 text-xs font-bold text-center">
          <div className={`py-1.5 rounded-lg transition-colors ${step >= 1 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-500'}`}>
            1. Shipping Address
          </div>
          <div className={`py-1.5 rounded-lg transition-colors ${step >= 2 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-500'}`}>
            2. Payment Method
          </div>
          <div className={`py-1.5 rounded-lg transition-colors ${step === 3 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-slate-500'}`}>
            3. Order Confirmation
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold rounded-xl">
            {errorMessage}
          </div>
        )}

        {/* Body Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          
          {/* STEP 1: SHIPPING ADDRESS */}
          {step === 1 && (
            <form onSubmit={handleNextToPayment} className="space-y-4">
              <h3 className="text-sm font-black text-slate-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" /> Delivery Address
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.fullName}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                    className="w-full glass-input px-3.5 py-2.5 rounded-xl text-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.phone}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                    className="w-full glass-input px-3.5 py-2.5 rounded-xl text-sm"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    className="w-full glass-input px-3.5 py-2.5 rounded-xl text-sm"
                    placeholder="123 Tech Boulevard, Suite 400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    className="w-full glass-input px-3.5 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">ZIP / Postal Code</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.zipCode}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                    className="w-full glass-input px-3.5 py-2.5 rounded-xl text-sm"
                  />
                </div>
              </div>

              {/* Order Total Preview Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400">Total Payable:</span>
                  <span className="block text-xl font-black text-amber-400">${grandTotal.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-6 py-3 rounded-xl shadow-glow-cyan flex items-center gap-2 transition-all"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT METHOD */}
          {step === 2 && (
            <div className="space-y-5">
              <h3 className="text-sm font-black text-slate-200 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-cyan-400" /> Select Payment Option
              </h3>

              {/* Payment Tabs */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setPaymentMethod('Credit Card')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    paymentMethod === 'Credit Card'
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs">Credit/Debit Card</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    paymentMethod === 'UPI'
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <QrCode className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs">UPI / QR Code</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    paymentMethod === 'COD'
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <Truck className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs">Cash on Delivery</span>
                </button>
              </div>

              {/* Card Visualization */}
              {paymentMethod === 'Credit Card' && (
                <div className="glass-card p-5 rounded-2xl border border-slate-700/80 bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-cyan-400 tracking-wider">
                    <span>TECHMART PREMIUM CARD</span>
                    <span>VISA</span>
                  </div>
                  <div className="text-lg font-mono tracking-widest text-slate-100 py-2">
                    {cardDetails.cardNumber}
                  </div>
                  <div className="flex justify-between text-xs text-slate-300 font-semibold">
                    <div>
                      <span className="text-[10px] text-slate-500 block">CARD HOLDER</span>
                      <span>{cardDetails.cardHolder}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">EXPIRES</span>
                      <span>{cardDetails.expiry}</span>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'UPI' && (
                <div className="glass-card p-4 rounded-xl text-center space-y-3">
                  <div className="w-32 h-32 bg-white p-2 rounded-xl mx-auto flex items-center justify-center border-4 border-cyan-400 shadow-glow-cyan">
                    <div className="w-full h-full bg-slate-950 rounded flex items-center justify-center text-cyan-400 font-mono font-bold text-xs">
                      [MOCK UPI QR]
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">Scan QR Code using Google Pay, PhonePe, or Paytm</p>
                </div>
              )}

              {paymentMethod === 'COD' && (
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
                  <p className="font-bold text-amber-400">⚡ Cash / Card on Delivery Enabled</p>
                  <p className="text-slate-400">Pay cash or tap card on delivery agent terminal upon arrival.</p>
                </div>
              )}

              {/* Action Triggers */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Shipping
                </button>

                <button
                  disabled={loading}
                  onClick={handlePlaceOrder}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-slate-950 font-black px-6 py-3 rounded-xl shadow-glow-gold flex items-center gap-2 transition-all"
                >
                  {loading ? 'Processing Order...' : `Pay & Place Order ($${grandTotal.toFixed(2)})`}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ORDER CONFIRMATION */}
          {step === 3 && completedOrder && (
            <div className="text-center py-6 space-y-5">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-glow-emerald animate-bounce">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-100">Order Successfully Placed!</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Order ID: <strong className="text-cyan-400 font-mono">{completedOrder.id}</strong>
                </p>
              </div>

              <div className="glass-card p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 max-w-md mx-auto space-y-2 text-left">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span>Estimated Delivery Time:</span>
                  <strong className="text-emerald-400 font-extrabold">⚡ 15 Minutes (Express Fleet)</strong>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span>Payment Method:</span>
                  <span className="font-semibold text-slate-200">{completedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Amount Paid:</span>
                  <strong className="text-amber-400 font-bold">${completedOrder.totalAmount.toFixed(2)}</strong>
                </div>
              </div>

              <div className="flex justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    onClose();
                    onOrderSuccess(completedOrder);
                  }}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-6 py-3 rounded-xl shadow-glow-cyan flex items-center gap-2 transition-all"
                >
                  <FileText className="w-4 h-4" /> View Printable Invoice
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
