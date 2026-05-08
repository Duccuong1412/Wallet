'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from '@/src/lib/mockData';
import { fetchProducts } from '@/src/lib/api';
import { Product } from '@/src/lib/types';
import ProductCard from './ProductCard';
import { Select, Spin } from 'antd';
import { Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, categoryFilter]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Sản phẩm</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">Mọi Mệnh Giá <br className="hidden sm:block" /> Bạn Đang Cần.</h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-grow sm:min-w-[300px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
              <input
                type="text"
                placeholder="Tìm sản phẩm..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Select
              defaultValue="all"
              className="h-[46px] w-full sm:w-48 !rounded-2xl"
              onChange={setCategoryFilter}
              suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}
              options={[
                { value: 'all', label: 'Tất cả khu vực' },
                { value: 'us', label: 'Khu vực US' },
                { value: 'vn', label: 'Khu vực VN' },
                { value: 'eu', label: 'Khu vực EU' },
              ]}
            />
          </div>
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Spin size="large" />
            <p className="mt-4 text-gray-500 animate-pulse">Đang tải sản phẩm...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-32 bg-gray-50 rounded-[40px] border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
               <Search className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
            <p className="text-gray-400">Thử tìm kiếm với từ khóa khác nhé.</p>
          </div>
        )}
      </div>
    </section>
  );
}
