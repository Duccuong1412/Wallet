import { Product, NewsItem } from './types';
import { PRODUCTS, NEWS } from './mockData';

const BASE_URL = 'https://69fdb40130ad0a6fd1c15492.mockapi.io/products';

export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) {
      console.warn('MockAPI products not found, falling back to local data');
      return PRODUCTS;
    }
    const data = await response.json();
    return Array.isArray(data) && data.length > 0 ? data : PRODUCTS;
  } catch (error) {
    console.error('Network error fetching products:', error);
    return PRODUCTS;
  }
}

export async function fetchProductById(id: string): Promise<Product | null> {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) return PRODUCTS.find(p => p.id === id) || null;
    return await response.json();
  } catch (error) {
    console.error('Error fetching product by id:', error);
    return PRODUCTS.find(p => p.id === id) || null;
  }
}

export async function fetchNews(): Promise<NewsItem[]> {
  try {
    const response = await fetch(`${BASE_URL}/news`);
    if (!response.ok) {
      console.warn('MockAPI news not found, falling back to local data');
      return NEWS;
    }
    const data = await response.json();
    return Array.isArray(data) && data.length > 0 ? data : NEWS;
  } catch (error) {
    console.error('Network error fetching news:', error);
    return NEWS;
  }
}
