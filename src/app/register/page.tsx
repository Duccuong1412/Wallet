'use client';
import React from 'react';
import { Button, Input, Form, Checkbox, Divider } from 'antd';
import { Mail, Lock, User, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';
import Layout from '@/src/components/Layout';

export default function RegisterPage() {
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
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Tạo tài khoản mới</h2>
            <p className="mt-3 text-gray-500 font-medium">
              Tham gia cộng đồng SteamWalletVN ngay hôm nay
            </p>
          </div>

          <Form
            name="register"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            className="mt-8 space-y-4"
          >
            <Form.Item
              name="fullname"
              rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
            >
              <Input 
                prefix={<User className="w-4 h-4 text-gray-400 mr-2" />} 
                placeholder="Họ và tên" 
                className="h-12 rounded-xl bg-gray-50 border-none hover:bg-gray-100 focus:bg-white transition-all"
              />
            </Form.Item>

            <Form.Item
              name="email"
              rules={[{ required: true, message: 'Vui lòng nhập Email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
            >
              <Input 
                prefix={<Mail className="w-4 h-4 text-gray-400 mr-2" />} 
                placeholder="Địa chỉ Email" 
                className="h-12 rounded-xl bg-gray-50 border-none hover:bg-gray-100 focus:bg-white transition-all"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }, { min: 6, message: 'Mật khẩu phải từ 6 ký tự!' }]}
            >
              <Input.Password 
                prefix={<Lock className="w-4 h-4 text-gray-400 mr-2" />} 
                placeholder="Mật khẩu" 
                className="h-12 rounded-xl bg-gray-50 border-none hover:bg-gray-100 focus:bg-white transition-all"
              />
            </Form.Item>

            <Form.Item
              name="confirm"
              dependencies={['password']}
              rules={[
                { required: true, message: 'Vui lòng xác nhận mật khẩu!' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Mật khẩu không khớp!'));
                  },
                }),
              ]}
            >
              <Input.Password 
                prefix={<ShieldCheck className="w-4 h-4 text-gray-400 mr-2" />} 
                placeholder="Xác nhận mật khẩu" 
                className="h-12 rounded-xl bg-gray-50 border-none hover:bg-gray-100 focus:bg-white transition-all"
              />
            </Form.Item>

            <Form.Item name="agreement" valuePropName="checked" rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject(new Error('Vui lòng chấp nhận điều khoản!')) }]}>
              <Checkbox className="text-gray-500 text-sm font-medium">
                Tôi đồng ý với <Link href="/support" className="text-primary font-bold">Điều khoản dịch vụ</Link>
              </Checkbox>
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                className="w-full h-12 bg-primary hover:!bg-primary-dark border-none rounded-xl text-lg font-bold text-white shadow-lg shadow-primary/30 transition-all"
              >
                Đăng ký tài khoản
              </Button>
            </Form.Item>
          </Form>

          <p className="text-center mt-10 text-gray-500 font-medium">
            Đã có tài khoản?{' '}
            <Link href="/login" className="text-primary font-black hover:underline">
              Đăng nhập ngay
            </Link>
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}
