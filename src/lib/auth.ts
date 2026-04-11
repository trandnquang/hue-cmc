import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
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

        // DEVELOPMENT MOCK
        // Trả về Mock LeTan (Lễ Tân).
        return {
          id: "1", 
          name: "Lễ tân Cửa hàng",
          email: "letan@huecostume.dev",
          role: "STAFF",
        };
      },
    }),
  ],
});
