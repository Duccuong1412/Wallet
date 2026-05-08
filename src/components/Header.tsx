'use client';
import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { Input, Badge, Button, Drawer } from 'antd';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';

const NAV_ITEMS = [
  { label: 'Cửa hàng', href: '/' },
  { label: 'Lịch sử nạp', href: '/history' },
  { label: 'Tin tức', href: '/news' },
  { label: 'Hỗ trợ', href: '/support' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block uppercase">
              STEAMWALLET.VN
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-primary' : 'text-gray-500 hover:text-primary'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-primary rounded-full"
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center bg-gray-50 rounded-full px-4 py-2 border border-gray-100 focus-within:ring-1 ring-primary/20 transition-all">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm thẻ Steam..."
                className="bg-transparent border-none focus:ring-0 text-sm w-48 ml-2 placeholder-gray-400"
              />
            </div>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-50 rounded-full transition-colors"
            >
              <Search className="w-5 h-5 text-gray-600" />
            </button>

            <Link href="/cart" className="p-2 hover:bg-gray-50 rounded-full transition-colors relative">
              <Badge count={2} size="small" offset={[2, -2]} color="#2563eb">
                <ShoppingCart className="w-5 h-5 text-gray-600" />
              </Badge>
            </Link>

            <div className="hidden md:flex items-center gap-2 ml-2">
              <Link href="/login">
                <Button type="text" className="font-bold text-gray-600 hover:!text-primary hover:!bg-primary-light h-10 px-4 rounded-xl transition-all">
                  Đăng nhập
                </Button>
              </Link>
              <Link href="/register">
                <Button type="primary" className="bg-primary hover:!bg-primary-dark border-none rounded-xl font-bold h-10 px-6 shadow-md shadow-primary/20 transition-all">
                  Đăng ký
                </Button>
              </Link>
            </div>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden p-2 hover:bg-gray-50 rounded-full transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      <Drawer
        title="Tìm kiếm"
        placement="top"
        onClose={() => setIsSearchOpen(false)}
        open={isSearchOpen}
        size="default"
        extra={
            <Button type="text" icon={<X className="w-4 h-4" />} onClick={() => setIsSearchOpen(false)} />
        }
        closable={false}
      >
        <div className="pb-4">
          <Input
            placeholder="Bạn đang tìm gì?"
            prefix={<Search className="w-4 h-4 text-gray-400 mr-2" />}
            size="large"
            className="rounded-xl"
            onPressEnter={() => setIsSearchOpen(false)}
          />
        </div>
      </Drawer>

      {/* Mobile Menu Drawer */}
      <Drawer
        title={
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="text-lg font-bold">STEAM WALLET</span>
          </div>
        }
        placement="right"
        onClose={() => setIsMenuOpen(false)}
        open={isMenuOpen}
        size="default"
      >
        <div className="flex flex-col gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-lg font-medium border-b border-gray-50 pb-2 transition-colors ${
                  isActive ? 'text-primary' : 'text-gray-800'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mt-4 pt-6 border-t border-gray-100 flex flex-col gap-4">
             <Link href="/login" onClick={() => setIsMenuOpen(false)}>
               <Button type="primary" className="w-full bg-primary hover:!bg-primary-dark border-none h-12 rounded-xl text-md font-semibold text-white">Đăng nhập</Button>
             </Link>
             <Link href="/register" onClick={() => setIsMenuOpen(false)}>
               <Button className="w-full h-12 rounded-xl text-md font-semibold hover:!border-primary hover:!text-primary transition-all">Đăng ký</Button>
             </Link>
          </div>
        </div>
      </Drawer>
    </header>
  );
}
