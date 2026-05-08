'use client';
import React from 'react';
import { Button, Input, Form, Checkbox, Divider } from 'antd';
import { Mail, Lock, Chrome, Github } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';
import Layout from '@/src/components/Layout';

export default function LoginPage() {
  const onFinish = (values: any) => {
    console.log('Success:', values);
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50"
        >
          <div className="text-center">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Chào mừng trở lại</h2>
            <p className="mt-3 text-gray-500 font-medium">
              Đăng nhập để quản lý ví Steam của bạn
            </p>
          </div>

          <Form
            name="login"
            layout="vertical"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            autoComplete="off"
            className="mt-8 space-y-4"
          >
            <Form.Item
              name="email"
              rules={[{ required: true, message: 'Vui lòng nhập Email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
            >
              <Input 
                prefix={<Mail className="w-4 h-4 text-gray-400 mr-2" />} 
                placeholder="Email của bạn" 
                className="h-12 rounded-xl bg-gray-50 border-none hover:bg-gray-100 focus:bg-white transition-all"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
            >
              <Input.Password 
                prefix={<Lock className="w-4 h-4 text-gray-400 mr-2" />} 
                placeholder="Mật khẩu" 
                className="h-12 rounded-xl bg-gray-50 border-none hover:bg-gray-100 focus:bg-white transition-all"
              />
            </Form.Item>

            <div className="flex items-center justify-between">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox className="text-gray-500 font-medium">Ghi nhớ</Checkbox>
              </Form.Item>
              <Link href="/support" className="text-sm font-bold text-primary hover:text-primary-dark">
                Quên mật khẩu?
              </Link>
            </div>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                className="w-full h-12 bg-primary hover:!bg-primary-dark border-none rounded-xl text-lg font-bold text-white shadow-lg shadow-primary/30 transition-all"
              >
                Đăng nhập
              </Button>
            </Form.Item>
          </Form>

          
          <p className="text-center mt-10 text-gray-500 font-medium">
            Chưa có tài khoản?{' '}
            <Link href="/register" className="text-primary font-black hover:underline">
              Đăng ký ngay
            </Link>
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}
