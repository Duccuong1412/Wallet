'use client';
import React from 'react';
import Layout from '@/src/components/Layout';
import { HISTORY } from '@/src/lib/mockData';
import { Table, Tag } from 'antd';

export default function HistoryPage() {
  const columns = [
    {
      title: 'Mã giao dịch',
      dataIndex: 'id',
      key: 'id',
      render: (text: string) => <span className="font-mono font-bold text-gray-900">{text}</span>,
    },
    {
      title: 'Sản phẩm',
      dataIndex: 'item',
      key: 'item',
      render: (text: string) => <span className="font-medium">{text}</span>,
    },
    {
      title: 'Giá tiền',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => (
        <span className="font-bold text-primary">
          {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)}
        </span>
      ),
    },
    {
      title: 'Ngày nạp',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => <span className="text-gray-400 text-sm">{date}</span>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Hoàn thành' ? 'success' : 'processing'} className="rounded-full px-3">
          {status}
        </Tag>
      ),
    },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Lịch sử nạp tiền</h1>
          <p className="text-gray-500">Xem lại các giao dịch bạn đã thực hiện trên SteamWalletVN</p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
          <Table 
            dataSource={HISTORY} 
            columns={columns} 
            rowKey="id" 
            pagination={false}
            scroll={{ x: 600 }}
          />
        </div>
      </div>
    </Layout>
  );
}
