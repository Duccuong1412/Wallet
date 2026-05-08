'use client';
import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap } from 'lucide-react';
import { Button } from 'antd';

export default function Hero() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="relative h-[280px] sm:h-[350px] rounded-[32px] overflow-hidden bg-gradient-to-br from-primary-dark to-indigo-700 text-white flex items-center p-8 sm:p-16"
        >
          <div className="relative z-10 max-w-xl">
            <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
              Nạp Steam Wallet <br /> Cực Nhanh & Uy Tín
            </h1>
            <p className="text-primary-light/80 text-lg mb-8 max-w-md hidden sm:block">
              Hệ thống tự động 100%, nhận mã code ngay sau khi thanh toán. An toàn và bảo mật tuyệt đối.
            </p>
            <div className="flex gap-4">
              <Button
                type="primary"
                size="large"
                className="h-12 px-8 rounded-lg !bg-white !text-primary-dark font-bold hover:!bg-primary-light border-none flex items-center gap-2"
              >
                Nạp ngay <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="large"
                ghost
                className="h-12 px-8 rounded-lg border-white/30 text-white hover:!border-white hover:!text-white font-semibold hidden sm:flex"
              >
                Bảng giá
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute right-[-10%] top-[-20%] w-[500px] h-[500px] bg-primary opacity-20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute right-12 bottom-12 opacity-10 pointer-events-none">
            <Zap className="w-48 h-48 sm:w-64 sm:h-64 text-white fill-white" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
