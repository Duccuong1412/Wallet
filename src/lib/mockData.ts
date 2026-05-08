import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'global', name: 'Global Wallet', icon: 'Globe' },
  { id: 'us', name: 'US Region', icon: 'Flag' },
  { id: 'vn', name: 'VN Region', icon: 'MapPin' },
  { id: 'eu', name: 'EU Region', icon: 'Euro' },
];

export const PRODUCTS: Product[] = [
   {
    "name": "Steam wallet code 5$",
    "price": 120000,
    "image": "https://loremflickr.com/2512/2794?lock=621705456482880",
    "category": "Loại",
    "id": "115"
  },
  {
    "name": "Steam wallet code 10$",
    "price": 290000,
    "image": "https://loremflickr.com/2240/2687?lock=7706539754087051",
    "category": "Loại",
    "id": "116"
  },
  {
    "name": "Steam wallet code 20$",
    "price": 560000,
    "image": "https://loremflickr.com/2777/1160?lock=6603586619755996",
    "category": "Loại",
    "id": "117"
  },
  {
    "name": "Steam wallet code 50$",
    "price": 1430000,
    "image": "https://loremflickr.com/1726/3839?lock=5386856737976140",
    "category": "Loại",
    "id": "118"
  },
  {
    "name": "Steam wallet code 100$",
    "price": 2750000,
    "image": "https://picsum.photos/seed/tXYhUvov1N/3542/3763",
    "category": "Loại",
    "id": "119"
  },
];

export const NEWS = [
  {
    id: '1',
    title: 'Steam Summer Sale 2024: Top 10 tựa game đáng mua nhất',
    excerpt: 'Khám phá những deal cực hời trong kỳ nghỉ hè năm nay trên Steam...',
    date: '02/05/2026',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=500',
  },
  {
    id: '2',
    title: 'Hướng dẫn bảo mật tài khoản Steam với Steam Guard',
    excerpt: 'Đừng để mất tài khoản oan uổng, hãy kích hoạt ngay lớp bảo mật này...',
    date: '01/05/2026',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=500',
  },
  {
    id: '3',
    title: 'Cập nhật tính năng nạp tiền tự động 24/7 tại SteamWalletVN',
    excerpt: 'Hệ thống nạp tiền nay đã nhanh hơn gấp 2 lần so với trước đây...',
    date: '28/04/2026',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500',
  },
];

export const HISTORY = [
  { id: 'TX10293', item: 'Steam Wallet $10 USD', price: 250000, status: 'Hoàn thành', date: '2026-05-05 14:20' },
  { id: 'TX10294', item: 'Steam Wallet $20 USD', price: 500000, status: 'Hoàn thành', date: '2026-05-04 09:15' },
  { id: 'TX10295', item: 'Steam Wallet $5 USD', price: 125000, status: 'Đang xử lý', date: '2026-05-07 10:00' },
];
