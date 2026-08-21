import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const FREE_SHIPPING_THRESHOLD = 99.00;

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('techmart_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedForLater, setSavedForLater] = useState(() => {
    const saved = localStorage.getItem('techmart_saved_later');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [badgeAnimating, setBadgeAnimating] = useState(false);

  useEffect(() => {
    localStorage.setItem('techmart_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('techmart_saved_later', JSON.stringify(savedForLater));
  }, [savedForLater]);

  const triggerBadgeAnimation = () => {
    setBadgeAnimating(true);
    setTimeout(() => setBadgeAnimating(false), 400);
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingIndex = prevItems.findIndex(item => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevItems, { ...product, quantity, checked: true }];
      }
    });
    triggerBadgeAnimation();
  };

  const updateQuantity = (productId, delta) => {
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const toggleItemCheck = (productId) => {
    setCartItems(prevItems => 
      prevItems.map(item => item.id === productId ? { ...item, checked: !item.checked } : item)
    );
  };

  const toggleAllChecks = (selectAll) => {
    setCartItems(prevItems => prevItems.map(item => ({ ...item, checked: selectAll })));
  };

  const saveForLater = (product) => {
    removeFromCart(product.id);
    setSavedForLater(prev => {
      if (!prev.some(item => item.id === product.id)) {
        return [...prev, product];
      }
      return prev;
    });
  };

  const moveToCartFromSaved = (product) => {
    setSavedForLater(prev => prev.filter(item => item.id !== product.id));
    addToCart(product, 1);
  };

  const removeFromSaved = (productId) => {
    setSavedForLater(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Checked items calculations
  const checkedItems = cartItems.filter(item => item.checked !== false);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const checkedItemCount = checkedItems.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = checkedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const originalSubtotal = checkedItems.reduce((acc, item) => acc + ((item.originalPrice || item.price) * item.quantity), 0);
  const savings = originalSubtotal - subtotal;
  
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || checkedItems.length === 0 ? 0 : 9.99;
  const tax = Math.round(subtotal * 0.08 * 100) / 100; // 8% estimated tax
  const grandTotal = Math.round((subtotal + shippingFee + tax) * 100) / 100;

  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        savedForLater,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleItemCheck,
        toggleAllChecks,
        saveForLater,
        moveToCartFromSaved,
        removeFromSaved,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        badgeAnimating,
        totalItemCount,
        checkedItemCount,
        checkedItems,
        subtotal,
        originalSubtotal,
        savings,
        shippingFee,
        tax,
        grandTotal,
        FREE_SHIPPING_THRESHOLD,
        freeShippingProgress,
        amountNeededForFreeShipping,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
