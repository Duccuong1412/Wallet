'use client';
import React from 'react';
import { CATEGORIES } from '@/src/lib/mockData';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

export default function CategoryList() {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-6 py-1.5 bg-primary text-white rounded-full text-xs font-bold shadow-sm whitespace-nowrap uppercase tracking-wider">
            Tất cả
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              className="px-6 py-1.5 bg-gray-100 text-gray-500 hover:bg-gray-200 rounded-full text-xs font-bold transition-all whitespace-nowrap uppercase tracking-wider"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
