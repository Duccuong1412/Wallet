# BÁO CÁO DỰ ÁN: STEAMWALLET.VN

## 1. Tổng quan dự án
- **Tên dự án:** SteamWalletVN Premium Store
- **Mục tiêu:** Xây dựng nền tảng thương mại điện tử chuyên cung cấp thẻ nạp Steam Wallet uy tín, nhanh chóng và bảo mật tại Việt Nam.
- **Đối tượng người dùng:** Game thủ có nhu cầu nạp tiền vào tài khoản Steam.

## 2. Công nghệ sử dụng (Tech Stack)
Dự án được xây dựng trên nền tảng Full-stack hiện đại:
- **Framework:** Next.js 15+ (App Router)
- **Ngôn ngữ:** TypeScript
- **Styling:** Tailwind CSS v4 & Lucide React (Icons)
- **UI Components:** Ant Design (Antd)
- **Animation:** Motion (framer-motion)

## 3. Các tính năng chính đã triển khai
1.  **Giao diện người dùng (UI):**
    - Thiết kế hiện đại, responsive hoàn toàn.
    - Hiệu ứng chuyển động mượt mà với Motion.
    - Thanh điều hướng (Header) có hiệu ứng gạch dưới "Active State" di chuyển linh hoạt.
2.  **Trang Cửa hàng (Home):**
    - Hiển thị danh sách thẻ nạp đa dạng theo vùng (Global, VN, US, EU).
    - Tìm kiếm và lọc sản phẩm nhanh chóng.
3.  **Giỏ hàng (Cart):**
    - Cho phép người dùng xem lại các sản phẩm đã chọn và tổng tiền.
4.  **Tin tức (News):**
    - Cập nhật thông tin khuyến mãi và hướng dẫn.
5.  **Lịch sử giao dịch (History):**
    - Theo dõi các đơn đặt hàng đã thực hiện.

## 4. Cấu trúc thư mục
- `/src/app`: Chứa routing và các trang chính.
- `/src/components`: Chứa các UI components tái sử dụng (Header, Footer, ProductCard...).
- `/src/lib`: Chứa types, mock data và các hàm tiện ích.

## 5. Hướng dẫn vận hành
1.  **Cài đặt:** `npm install`
2.  **Chạy Dev:** `npm run dev`
3.  **Build:** `npm run build`
