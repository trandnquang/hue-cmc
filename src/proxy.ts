import NextAuth from "next-auth";
import { authConfig } from "./lib/auth.config";

export default NextAuth(authConfig).auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const isAuthRoute = nextUrl.pathname.startsWith("/login");
  
  // Các API Routes sẽ được xử lý riêng bên trong endpoint API,
  // nên không check auth của /api/auth/* trong middleware chung.
  const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");

  if (isApiAuthRoute) {
    return;
  }

  if (isAuthRoute) {
    if (isLoggedIn) {
      return Response.redirect(new URL("/dashboard", nextUrl));
    }
    return;
  }

  if (!isLoggedIn) {
    let callbackUrl = nextUrl.pathname;
    if (nextUrl.search) {
      callbackUrl += nextUrl.search;
    }

    const encodedCallbackUrl = encodeURIComponent(callbackUrl);
    return Response.redirect(
      new URL(`/login?callbackUrl=${encodedCallbackUrl}`, nextUrl)
    );
  }

  // Dashboard route gốc -> Redirect vào view phù hợp với từng Role nếu cần
  if (nextUrl.pathname === "/") {
      return Response.redirect(new URL("/dashboard", nextUrl));
  }
});

// Options required for next-auth middleware in App Router
export const config = {
  matcher: [
    // Bỏ qua các file tĩnh và _next framework,
    // intercept TẤT CẢ các routes còn lại để middleware xử lý
    "/((?!_next/static|_next/image|favicon.ico|images|uploads|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
