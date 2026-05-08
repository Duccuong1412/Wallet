'use client';
import React from 'react';
import Hero from '@/src/components/Hero';
import CategoryList from '@/src/components/CategoryList';
import ProductGrid from '@/src/components/ProductGrid';
import Layout from '@/src/components/Layout';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <CategoryList />
      <ProductGrid />
    </Layout>
  );
}
