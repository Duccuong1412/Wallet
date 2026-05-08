import React from 'react';
import { Facebook, Twitter, Instagram, Github, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="px-8 py-8 bg-gray-50 border-t border-gray-100 text-gray-400 text-xs flex flex-col sm:flex-row justify-between items-center gap-6">
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
        <span className="font-medium">© 2024 SteamWalletVN. Bản quyền thuộc về IT Expert Corp.</span>
        <div className="flex gap-4">
          <Link href="/" className="hover:text-primary transition-colors">Điều khoản</Link>
          <Link href="/" className="hover:text-primary transition-colors">Bảo mật</Link>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex space-x-2">
          <div className="w-8 h-5 bg-gray-200 rounded-sm" />
          <div className="w-8 h-5 bg-gray-200 rounded-sm" />
          <div className="w-8 h-5 bg-gray-200 rounded-sm" />
        </div>
        <span className="font-medium text-gray-400 italic">Thanh toán an toàn 100%</span>
      </div>
    </footer>
  );
}
