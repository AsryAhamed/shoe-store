import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/currencyFormatter';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.sizes && product.sizes.length > 0) {
      addToCart(product, product.sizes[0]);
    }
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to add to wishlist');
      return;
    }
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group card relative overflow-hidden transform hover:-translate-y-2 transition-all duration-300"
    >
      {/* Badge */}
      {product.is_featured && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-accent-500 text-white text-xs font-bold rounded-full">
          FEATURED
        </div>
      )}

      {/* Wishlist Button */}
      <button
        onClick={toggleWishlist}
        className="absolute top-4 right-4 z-10 p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
      >
        <Heart
          className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`}
        />
      </button>

      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-700 aspect-square">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
          >
            <ShoppingCart className="w-5 h-5 text-gray-900 dark:text-white" />
          </button>
          <button className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
            <Eye className="w-5 h-5 text-gray-900 dark:text-white" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        {/* Brand */}
        <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold uppercase tracking-wide">
          {product.brand?.name || 'Brand'}
        </p>

        {/* Name */}
        <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating || 0)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300 dark:text-gray-600'
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
            ({product.rating || 0})
          </span>
        </div>

        {/* Price & Stock */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(product.price)}
            </span>
          </div>
          <div className={`text-xs font-semibold px-2 py-1 rounded ${
            product.stock > 10
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
          }`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </div>
        </div>

        {/* Available Sizes */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="flex gap-1 flex-wrap pt-2">
            {product.sizes.slice(0, 5).map((size) => (
              <span
                key={size}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 5 && (
              <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                +{product.sizes.length - 5}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;