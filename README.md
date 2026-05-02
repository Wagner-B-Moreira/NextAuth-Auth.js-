# 🔐 Autenticação no Next.js com Auth.js

Um projeto moderno de autenticação usando **Next.js 15** e **Auth.js**, com suporte a múltiplos provedores de login e banco de dados PostgreSQL.

## 📖 Sobre o Projeto

Este projeto demonstra uma implementação completa e segura de um sistema de autenticação em uma aplicação Next.js moderna. Ele integra o **Auth.js** (sucessor do NextAuth.js) com suporte a múltiplos provedores de autenticação, incluindo:

- **Autenticação por Email/Senha** com hash seguro usando bcryptjs
- **OAuth com Google** para login rápido e seguro
- **Autenticação por Email** através do serviço Resend

O projeto utiliza **Prisma** como ORM para gerenciar os dados de usuários, sessões e contas vinculadas em um banco de dados PostgreSQL. Inclui também um **middleware de proteção** de rotas e uma interface moderna com componentes do **Shadcn/ui** e **Tailwind CSS**.

É ideal para:
- 🎓 Aprender como implementar autenticação segura em Next.js
- 🚀 Usar como base para projetos que precisam de autenticação
- 📚 Entender a integração de múltiplos provedores OAuth
- 🔒 Implementar boas práticas de segurança

## ✨ Funcionalidades

- ✅ Login com **Email/Senha** (com hash seguro)
- ✅ Login com **Google OAuth**
- ✅ Login com **Email** (via Resend)
- ✅ Gerenciamento de sessões seguras
- ✅ Banco de dados com **Prisma** e **PostgreSQL**
- ✅ Interface moderna com **Shadcn/ui**
- ✅ Middleware de autenticação
- ✅ Validação de formulários com React Hook Form
- ✅ Proteção de rotas contra acesso não autorizado

## 🛠️ Tecnologias

- **Next.js 15** - Framework React
- **Auth.js** - Autenticação
- **Prisma** - ORM
- **PostgreSQL** - Banco de dados
- **TypeScript** - Type safety
- **Shadcn/ui** - Componentes UI

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18+
- PostgreSQL
- Conta Google para OAuth (opcional)

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/nextauth-project.git
cd nextauth
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

4. **Edite o `.env.local` com suas credenciais:**
```env
# Gere com: openssl rand -base64 32
AUTH_SECRET=seu_secret_aqui

# Banco de dados PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# Google OAuth (opcional)
AUTH_GOOGLE_ID=seu_client_id
AUTH_GOOGLE_SECRET=seu_client_secret

# Resend (opcional)
AUTH_RESEND_KEY=sua_chave_resend
```

5. **Execute as migrations do banco**
```bash
npx prisma migrate dev
```

6. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

```
nextauth/
├── app/
│   ├── api/auth/[...nextauth]/route.ts   # Rota de autenticação
│   ├── actions/                          # Server actions
│   ├── middleware.ts                     # Proteção de rotas
│   ├── layout.tsx                        # Layout principal
│   └── page.tsx                          # Home
├── lib/
│   ├── auth.ts                           # Configuração Auth.js
│   └── prisma.ts                         # Cliente Prisma
├── components/
│   └── ui/                               # Componentes Shadcn
├── prisma/
│   ├── schema.prisma                     # Schema do banco
│   └── migrations/                       # Migrations
└── public/                               # Arquivos estáticos
```

## 🔑 Variáveis de Ambiente

| Variável | Descrição |
|----------|-----------|
| `AUTH_SECRET` | Chave para assinar tokens JWT |
| `DATABASE_URL` | URL de conexão PostgreSQL |
| `AUTH_GOOGLE_ID` | ID do cliente Google OAuth |
| `AUTH_GOOGLE_SECRET` | Secret do cliente Google OAuth |
| `AUTH_RESEND_KEY` | Chave API do serviço Resend |

## 📚 Documentação

- [Auth.js Documentation](https://authjs.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)

## 📄 Licença

MIT

---

**Desenvolvido com ❤️ Por Wagner Moreira bastos usando Next.js e Auth.js**
