'use client';
import React from 'react';
import Layout from '@/src/components/Layout';
import { Collapse } from 'antd';
import { Mail, MessageCircle, Phone, Search } from 'lucide-react';

export default function SupportPage() {
  const faqs = [
    {
      question: 'Làm thế nào để nạp Steam Wallet?',
      answer: 'Bạn chỉ cần chọn mệnh giá thẻ mong muốn, thêm vào giỏ hàng và tiến hành thanh toán. Sau khi thanh toán hoàn tất, mã code sẽ được gửi ngay lập tức vào email hoặc mục Lịch sử nạp của bạn.'
    },
    {
      question: 'Mã code có thời hạn sử dụng không?',
      answer: 'Các mã Steam Wallet code tại SteamWalletVN là mã chính hãng từ Valve và không có thời hạn sử dụng. Tuy nhiên, chúng tôi khuyến khích bạn nên nạp ngay sau khi nhận mã.'
    },
    {
      question: 'Tôi có thể dùng thẻ US cho tài khoản Việt Nam không?',
      answer: 'Hiện tại Steam đã thực hiện chính sách khóa vùng. Bạn chỉ có thể nạp mã code đúng với quốc gia của tài khoản Steam. Ví dụ: Tài khoản Việt Nam chỉ nạp được mã VND, tài khoản US chỉ nạp được mã USD.'
    },
    {
      question: 'Nếu mã code bị lỗi tôi phải làm sao?',
      answer: 'Vui lòng liên hệ ngay với bộ phận hỗ trợ khách hàng của chúng tôi qua Chatbox hoặc Hotline. Chúng tôi cam kết xử lý và bảo hành 100% cho mọi giao dịch.'
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Chúng tôi có thể giúp gì?</h1>
            <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Tìm kiếm câu hỏi..." 
                className="w-full pl-16 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-3xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            <div className="p-8 bg-white border border-gray-100 rounded-3xl text-center shadow-sm hover:shadow-md transition-shadow">
               <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
                 <Mail className="w-6 h-6" />
               </div>
               <h3 className="font-bold mb-1">Email</h3>
               <p className="text-gray-400 text-sm">cuongngo9507@gmail.com</p>
            </div>
            <div className="p-8 bg-white border border-gray-100 rounded-3xl text-center shadow-sm hover:shadow-md transition-shadow">
               <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
                 <MessageCircle className="w-6 h-6" />
               </div>
               <h3 className="font-bold mb-1">Live Chat</h3>
               <p className="text-gray-400 text-sm">Hỗ trợ 24/7</p>
            </div>
            <div className="p-8 bg-white border border-gray-100 rounded-3xl text-center shadow-sm hover:shadow-md transition-shadow">
               <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
                 <Phone className="w-6 h-6" />
               </div>
               <h3 className="font-bold mb-1">Hotline</h3>
               <p className="text-gray-400 text-sm">0879 722 932</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-8">Câu hỏi thường gặp (FAQ)</h2>
            <Collapse 
              ghost 
              accordion 
              expandIconPlacement="end" 
              className="support-collapse"
              items={faqs.map((faq, index) => ({
                key: index,
                label: <span className="font-bold text-gray-800">{faq.question}</span>,
                children: <p className="text-gray-500 leading-relaxed pl-2">{faq.answer}</p>,
                className: "border-b border-gray-50 last:border-0 py-2"
              }))}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
