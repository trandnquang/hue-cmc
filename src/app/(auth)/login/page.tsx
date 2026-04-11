import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Đăng nhập | Quản lý Cổ phục Huế",
  description: "Đăng nhập vào hệ thống quản lý cửa hàng",
};

export default function LoginPage() {
  return (
    <div className="flex bg-muted/20 items-center justify-center min-h-screen">
      <Suspense fallback={<div>Đang tải kết nối chứng thực...</div>}>
         <LoginForm />
      </Suspense>
    </div>
  );
}
