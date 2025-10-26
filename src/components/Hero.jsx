import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Star } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 dark:bg-primary-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-bounce-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 dark:bg-accent-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-bounce-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-lg">
              <TrendingUp className="w-4 h-4 text-accent-500" />
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                #1 Trending Shoe Store
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Step Into
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">
                Your Style
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Discover the latest collection of premium footwear from world's top brands. 
              Comfort meets fashion in every step.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="flex items-center gap-1 text-3xl font-bold text-gray-900 dark:text-white">
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                  4.9
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Customer Rating</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">50K+</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Happy Customers</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">200+</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Premium Styles</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products?featured=true"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-full shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200"
              >
                View Collection
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-slide-up">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
                alt="Featured Shoe"
                className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
              {/* Floating Offer Card */}
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl animate-bounce-slow">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                  20% OFF
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">On First Order</p>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-900 dark:to-accent-900 rounded-3xl -z-10 blur-3xl opacity-30"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;