import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../utils/currencyFormatter';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const product = item.products;

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    if (newQuantity > product.stock) {
      alert('Not enough stock');
      return;
    }
    updateQuantity(item.id, newQuantity);
  };

  return (
    <div className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="flex-shrink-0">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200'}
          alt={product.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link
          to={`/product/${product.id}`}
          className="font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          {product.name}
        </Link>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Size: {item.size}
        </p>
        <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">
          {formatCurrency(product.price)}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex flex-col items-end gap-4">
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
        >
          <Trash2 className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-r-lg transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Subtotal */}
        <p className="text-lg font-bold text-gray-900 dark:text-white">
          {formatCurrency(product.price * item.quantity)}
        </p>
      </div>
    </div>
  );
};

export default CartItem;