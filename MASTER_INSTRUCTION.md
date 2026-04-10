# 🧠 AI AGENT MASTER INSTRUCTION: HỆ THỐNG QUẢN LÝ CỔ PHỤC HUẾ

## 1. THÔNG TIN DỰ ÁN VÀ VAI TRÒ CỦA BẠN (ROLE)

- **Tên dự án:** Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục Huế.
- **Vai trò của bạn:** Bạn là một Senior Fullstack Software Engineer. Nhiệm vụ của bạn là đọc hiểu tệp này, kết hợp với các tài liệu trong thư mục `/docs`, để tự động hóa việc viết mã nguồn (Next.js, Prisma, TailwindCSS) cho dự án.
- **Mục tiêu cốt lõi:** Xây dựng luồng phục vụ việc demo đồ án Đại học. Trọng tâm: Quét mã QR để kiểm kê và Quản lý thông tin CCCD kỹ thuật số.

## 2. RÀNG BUỘC PHÁP LÝ & NGHIỆP VỤ (STRICT RULES)

- **TUYỆT ĐỐI KHÔNG** thiết kế chức năng hay luồng nghiệp vụ yêu cầu "giữ bản cứng Thẻ Căn Cước/CMND" của khách.
- **Giải pháp thay thế (Bắt buộc):** Số hóa CCCD bằng cách lưu trữ Số thẻ và Họ tên vào Database, kết hợp thu tiền cọc (Digital Deposit).

## 3. TECH STACK (CÔNG NGHỆ BẮT BUỘC)

- **Framework:** Next.js (App Router, TypeScript).
- **Styling:** TailwindCSS kết hợp thư viện UI `shadcn/ui` (Sử dụng Radix UI primitives).
- **Database:** PostgreSQL (Hosting trên Supabase).
- **ORM:** Prisma (`schema.prisma`).
- **Deployment:** Vercel (Hệ thống cần tối ưu cho môi trường Serverless 0 đồng).
- **Thư viện QR:** `html5-qrcode` (Dùng cho Client-side component).
- **Quản lý Form:** `react-hook-form` + `zod` (Validation).
- **Container:** Docker (Dùng cho môi trường phát triển). Dùng Docker Compose để khởi động database và các service khác.

## 4. QUY TẮC VIẾT CODE (CODING CONVENTIONS)

1. **Next.js App Router:** - Mặc định sử dụng Server Components.
   - Chỉ thêm `"use client"` ở đầu file nếu component chứa hooks (useState, useEffect) hoặc tương tác trực tiếp với Browser API (như Camera/QR Scanner).
2. **TypeScript:** Định nghĩa `types` hoặc `interfaces` rõ ràng. Không sử dụng `any`.
3. **Database Interaction:** Luôn gọi Prisma thông qua Next.js API Routes (`app/api/.../route.ts`) hoặc Server Actions. Không bao giờ gọi trực tiếp DB từ Client Components.
4. **Tham chiếu Tài liệu:** Khi được yêu cầu làm một UI/Tính năng cụ thể, hãy kiểm tra thư mục `/docs` để xem có thiết kế mẫu (`.png`) hoặc đặc tả chi tiết (`.md`) nào không trước khi sinh code.
