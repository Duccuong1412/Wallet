'use client';
import React, { useState } from 'react';
import Layout from '@/src/components/Layout';
import { PRODUCTS } from '@/src/lib/mockData';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button, message } from 'antd';
import Link from 'next/link';

import Image from 'next/image';

export default function CartPage() {
  const [items, setItems] = useState(PRODUCTS.slice(0, 2)); // Mock cart items with state

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const removeItem = (id: string, name: string) => {
    setItems(items.filter(item => item.id !== id));
    message.success(`Đã xóa ${name} khỏi giỏ hàng`);
  };

  const subtotal = items.reduce((acc, item) => acc + item.price, 0);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="flex items-center gap-3 mb-10">
           <div className="w-10 h-10 bg-primary-light text-primary rounded-xl flex items-center justify-center">
             <ShoppingBag className="w-5 h-5" />
           </div>
           <h1 className="text-3xl font-bold text-gray-900">Giỏ hàng của bạn</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-3xl border border-gray-100 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
                <div className="w-32 aspect-video rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 relative">
                   <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover opacity-80"
                    referrerPolicy="no-referrer"
                   />
                </div>
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">{item.category} region</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-gray-50 rounded-lg p-1">
                    <button className="p-1 hover:bg-white rounded transition-colors"><Minus className="w-3 h-3 text-gray-400" /></button>
                    <span className="px-3 font-bold text-sm">1</span>
                    <button className="p-1 hover:bg-white rounded transition-colors"><Plus className="w-3 h-3 text-gray-400" /></button>
                  </div>
                  <span className="font-bold text-gray-900 min-w-[100px] text-right">{formatPrice(item.price)}</span>
                  <button 
                    onClick={() => removeItem(item.id, item.name)}
                    className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            {items.length === 0 && (
              <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <p className="text-gray-400 mb-6">Giỏ hàng đang trống.</p>
                <Link href="/">
                  <Button type="primary" className="bg-primary rounded-lg h-12 px-8 text-white border-none">Tiếp tục mua sắm</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm sticky top-24">
               <h2 className="text-xl font-bold mb-6">Tổng đơn hàng</h2>
               <div className="space-y-4 mb-8">
                 <div className="flex justify-between text-gray-500">
                    <span>Tạm tính</span>
                    <span className="text-gray-900 font-medium">{formatPrice(subtotal)}</span>
                 </div>
                 <div className="flex justify-between text-gray-500">
                    <span>Phí dịch vụ</span>
                    <span className="text-gray-900 font-medium">Miễn phí</span>
                 </div>
                 <div className="pt-4 border-t border-gray-50 flex justify-between">
                    <span className="font-bold text-gray-900">Tổng cộng</span>
                    <span className="font-bold text-2xl text-primary">{formatPrice(subtotal)}</span>
                 </div>
               </div>
               <Button 
                type="primary" 
                block 
                size="large" 
                className="h-14 bg-primary hover:!bg-primary-dark rounded-xl text-lg font-bold flex items-center justify-center gap-2 text-white"
               >
                 Thanh toán ngay <ArrowRight className="w-5 h-5" />
               </Button>
               <p className="text-[10px] text-gray-400 text-center mt-6 uppercase tracking-widest leading-relaxed">
                 Nhận mã code ngay sau khi thanh toán thành công
               </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
