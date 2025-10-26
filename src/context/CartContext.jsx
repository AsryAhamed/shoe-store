import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [user]);

  const fetchCart = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('cart')
      .select(`
        *,
        products (*)
      `)
      .eq('user_id', user.id);

    if (!error && data) {
      setCart(data);
    }
    setLoading(false);
  };

  const addToCart = async (product, size, quantity = 1) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    const { data, error } = await supabase
      .from('cart')
      .upsert({
        user_id: user.id,
        product_id: product.id,
        quantity,
        size,
      }, { onConflict: 'user_id,product_id,size' })
      .select();

    if (!error) {
      await fetchCart();
    }
  };

  const updateQuantity = async (cartId, quantity) => {
    const { error } = await supabase
      .from('cart')
      .update({ quantity })
      .eq('id', cartId);

    if (!error) {
      await fetchCart();
    }
  };

  const removeFromCart = async (cartId) => {
    const { error } = await supabase
      .from('cart')
      .delete()
      .eq('id', cartId);

    if (!error) {
      await fetchCart();
    }
  };

  const clearCart = async () => {
    if (!user) return;
    
    const { error } = await supabase
      .from('cart')
      .delete()
      .eq('user_id', user.id);

    if (!error) {
      setCart([]);
    }
  };

  const cartTotal = cart.reduce((total, item) => {
    return total + (item.products?.price || 0) * item.quantity;
  }, 0);

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cart,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount,
    fetchCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};