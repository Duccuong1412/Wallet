'use client';
import React, { useState, useEffect } from 'react';
import Layout from '@/src/components/Layout';
import { fetchNews } from '@/src/lib/api';
import { NewsItem } from '@/src/lib/types';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Spin } from 'antd';

import Image from 'next/image';

export default function NewsPage() {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      const data = await fetchNews();
      setNewsList(data);
      setLoading(false);
    };
    loadNews();
  }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Tin Tức Steam</h1>
          <p className="text-gray-500 max-w-xl mx-auto italic">
            Cập nhật những thông tin mới nhất về Steam, khuyến mãi và các tựa game hot.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Spin size="large" />
            <p className="mt-4 text-gray-500 animate-pulse">Đang tải tin tức...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {newsList.map((news) => (
              <div key={news.id} className="group cursor-pointer">
                <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 bg-gray-50">
                  <Image 
                    src={news.image} 
                    alt={news.title} 
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase text-gray-900">{news.date}</span>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {news.title}
                </h2>
                <p className="text-gray-500 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {news.excerpt}
                </p>
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  Đọc tiếp <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
