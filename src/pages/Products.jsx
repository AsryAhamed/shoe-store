import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';
import { supabase } from '../lib/supabaseClient';
import { Loader } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, searchParams]);

  const fetchData = async () => {
    try {
      const [productsRes, brandsRes, categoriesRes] = await Promise.all([
        supabase.from('products').select('*, brands(*), categories(*)'),
        supabase.from('brands').select('*'),
        supabase.from('categories').select('*')
      ]);

      setProducts(productsRes.data || []);
      setBrands(brandsRes.data || []);
      setCategories(categoriesRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async () => {
    setLoading(true);
    try {
      let query = supabase.from('products').select('*, brands(*), categories(*)');

      // Apply URL params
      const categoryParam = searchParams.get('category');
      const brandParam = searchParams.get('brand');
      const featuredParam = searchParams.get('featured');

      if (categoryParam) {
        query = query.eq('category_id', categoryParam);
      }
      if (brandParam) {
        query = query.eq('brand_id', brandParam);
      }
      if (featuredParam === 'true') {
        query = query.eq('is_featured', true);
      }

      // Apply filter bar filters
      if (filters.category) {
        query = query.eq('category_id', filters.category);
      }
      if (filters.brand) {
        query = query.eq('brand_id', filters.brand);
      }
      if (filters.minPrice) {
        query = query.gte('price', parseFloat(filters.minPrice));
      }
      if (filters.maxPrice) {
        query = query.lte('price', parseFloat(filters.maxPrice));
      }

      const { data } = await query;
      let filteredProducts = data || [];

      // Filter by size (array contains)
      if (filters.size) {
        filteredProducts = filteredProducts.filter(p => 
          p.sizes && p.sizes.includes(filters.size)
        );
      }

      // Sort products
      if (filters.sortBy === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
      } else if (filters.sortBy === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
      } else if (filters.sortBy === 'popular') {
        filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      } else {
        filteredProducts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      }

      setProducts(filteredProducts);
    } catch (error) {
      console.error('Error filtering products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Explore Our Collection
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {products.length} products found
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar 
          onFilterChange={handleFilterChange}
          brands={brands}
          categories={categories}
        />

        {/* Products Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              No products found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Try adjusting your filters or search criteria
            </p>
            <button
              onClick={() => setFilters({})}
              className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;