// Configuração de autenticação com Auth.js usando Prisma,
// incluindo login por email/senha (Credentials), Google e email (Resend) 

// Usado para autenticar usuários na aplicação,
// permitindo login seguro e gerenciamento de sessão 

// Se o email e senha estiverem corretos (iguais aos do cadastro),
// o usuário é autenticado e entra no sistema;
// caso contrário, o acesso é negado

import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import Resend from "next-auth/providers/resend";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google,
    Resend({
      from: "onboarding@resend.dev",
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize({ email, password }) {
        if (!email || !password) return null;
        const user = await prisma.user.findUnique({
          where: { email: email as string },
        });
        if (!user || !user.password) return null;
        const isPasswordValid = await bcrypt.compare(
          password as string,
          user.password
        );
        if (!isPasswordValid) return null;
        return {
           id: user.id,
          name: user.name,
          email: user.email, 
          password: user.password
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
});