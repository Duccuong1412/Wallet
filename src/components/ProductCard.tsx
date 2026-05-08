'use client';
import React from 'react';
import { Product } from '@/src/lib/types';
import { Plus } from 'lucide-react';
import { Button, message } from 'antd';
import { motion } from 'motion/react';

import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-white rounded-3xl overflow-hidden border border-gray-100/50 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 flex flex-col p-4"
    >
      <Link href={`/product/${product.id}`} className="block relative aspect-video rounded-2xl overflow-hidden bg-gray-50/50 mb-5 flex items-center justify-center group/img">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover/img:scale-110 transition-transform duration-700 opacity-90"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/5 flex items-center justify-center pointer-events-none">
           <span className="text-4xl font-black text-white/40">{product.name.includes('$') ? product.name.split(' ').find(p => p.startsWith('$')) : ''}</span>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/5 transition-colors duration-300" />
      </Link>

      <div className="flex flex-col flex-grow px-2">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-md font-black text-gray-900 group-hover:text-primary transition-colors mb-1 line-clamp-1 tracking-tight">
            {product.name}
          </h3>
        </Link>
        <p className="text-[10px] text-gray-400 mb-4 uppercase tracking-[0.1em] font-black">
          {product.category.toUpperCase()} • Instant Delivery
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-black text-primary tracking-tight">
              {formatPrice(product.price)}
            </span>
            <span className="text-[10px] text-gray-300 line-through font-bold">
              {formatPrice(product.price * 1.1)}
            </span>
          </div>
          <Button
            type="primary"
            className="w-11 h-11 !bg-primary-light !text-primary hover:!bg-primary hover:!text-white rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm border-none"
            onClick={(e) => {
              e.preventDefault();
              message.success(`Đã thêm ${product.name} vào giỏ hàng`);
            }}
            icon={<Plus className="w-6 h-6" />}
          />
        </div>
      </div>
    </motion.div>
  );
}
