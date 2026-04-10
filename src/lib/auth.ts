import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Tên đăng nhập", type: "text" },
        password: { label: "Mật khẩu", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        // 1. Tìm user trong Prisma DB & Check active (KichHoat = true)
        const user = await prisma.user.findUnique({
          where: { username: credentials.username as string },
          include: { role: true },
        });

        if (!user || (!user.isActive)) {
          return null; // Trả về null sẽ hiển thị lỗi CredentialsSignin ở phía client
        }

        // 2. Validate mật khẩu
        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.passwordHash
        );

        if (!isPasswordValid) {
          return null;
        }

        // 3. Trả về object user được ghi vào Session
        return {
          id: user.id,
          name: user.username,
          email: user.email,
          role: user.role.name, // Lấy tên Role (VD: ROLE_MANAGER)
        };
      },
    }),
  ],
  callbacks: {
    // Inject các field custom (role) từ token vào session
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login", // Đường dẫn trang login custom
  },
  session: {
    strategy: "jwt", // Do dùng custom credentials, bắt buộc là JWT
  },
  secret: process.env.AUTH_SECRET,
});
