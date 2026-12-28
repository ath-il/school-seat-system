import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { loginSchema } from "@/lib/validation/schemas";
import { prisma } from "@/lib/db";
import { verifyDjangoPassword } from "@/server/auth/django-password";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 12, // 12 hours
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "SeatWise Account",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { username, password } = parsed.data;

        const user = await prisma.auth_user.findUnique({
          where: { username },
          select: {
            id: true,
            username: true,
            password: true,
            email: true,
            first_name: true,
            last_name: true,
            is_staff: true,
            is_superuser: true,
            is_active: true,
          },
        });

        if (!user || !user.is_active) return null;

        const valid = verifyDjangoPassword(password, user.password);
        if (!valid) return null;

        const fullName = `${user.first_name} ${user.last_name}`.trim();
        return {
          id: user.id.toString(),
          username: user.username,
          name: fullName || user.username,
          email: user.email,
          isStaff: user.is_staff,
          isSuperuser: user.is_superuser,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
        token.name = user.name;
        token.email = user.email;
        token.isStaff = user.isStaff;
        token.isSuperuser = user.isSuperuser;
      }
      return token;
    },
    async session({ session, token }) {
      session.user = {
        id: token.id,
        username: token.username,
        name: token.name,
        email: token.email,
        isStaff: Boolean(token.isStaff),
        isSuperuser: Boolean(token.isSuperuser),
      };
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
