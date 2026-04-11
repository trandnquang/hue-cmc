import NextAuth from "next-auth";
import { authConfig } from "./lib/auth.config";
import { NextResponse } from "next/server";

const SECURE_LOCAL_TOKEN = process.env.STATIC_LOCAL_API_KEY || "hu3-c0p-huc-2026-securekey";

export default NextAuth(authConfig).auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const isAuthRoute = nextUrl.pathname.startsWith("/login");
  const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");
  const isPosApiRoute = nextUrl.pathname.startsWith('/api/v1');

  // Khối rẽ nhánh: Xử lý Vành Đai API LAN (Edge Guarding) thay vì chạy Cookie
  if (isPosApiRoute) {
      if (nextUrl.pathname.includes('/webhook-listener')) {
         return; // Bỏ qua cơ chế bảo vệ nếu là webhook ngoài internet (dựa vào HMAC)
      }

      const authHeader = req.headers.get('authorization');
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
         return NextResponse.json(
           { success: false, error: "UnauthorizedException", message: "API Gateway: Missing or Invalid Bearer Header" },
           { status: 401 }
         );
      }

      const token = authHeader.split(' ')[1];
      if (token !== SECURE_LOCAL_TOKEN) {
         return NextResponse.json(
           { success: false, error: "InvalidStaticToken", message: "API Gateway: Authentication Failed" },
           { status: 403 }
         );
      }
      
      // Nếu API bypass token tĩnh thành công, thả tự do (không áp dụng NextAuth JWT chậm chạp)
      return; 
  }

  // Khối rẽ nhánh NextAuth truyền thống cho Route Web/UI /dashboard
  if (isApiAuthRoute) return;

  if (isAuthRoute) {
    if (isLoggedIn) {
      return Response.redirect(new URL("/dashboard", nextUrl));
    }
    return;
  }

  if (!isLoggedIn) {
    let callbackUrl = nextUrl.pathname;
    if (nextUrl.search) callbackUrl += nextUrl.search;
    return Response.redirect(new URL(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`, nextUrl));
  }

  if (nextUrl.pathname === "/") {
      return Response.redirect(new URL("/dashboard", nextUrl));
  }
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images|uploads|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
