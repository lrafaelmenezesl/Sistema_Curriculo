# 📄 CurrículoPro

Sistema web moderno para criação de currículos profissionais.

## 🗂️ Estrutura do Projeto

```
CURRICULO/
├── backend/          # API Node.js + Express + Prisma + SQLite
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── resumeController.js
│   │   ├── middlewares/
│   │   │   └── authMiddleware.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── resumeRoutes.js
│   │   ├── prisma.js
│   │   └── server.js
│   └── .env
└── frontend/         # React + Vite + Tailwind CSS
    └── src/
        ├── components/
        │   ├── editor/
        │   │   ├── EditorSidebar.jsx
        │   │   └── SortableSection.jsx
        │   ├── templates/
        │   │   └── ResumeTemplates.jsx
        │   └── PrivateRoute.jsx
        ├── lib/
        │   └── api.js
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   └── Editor.jsx
        ├── store/
        │   ├── useAuthStore.js
        │   ├── useResumeStore.js
        │   └── useThemeStore.js
        ├── App.jsx
        └── main.jsx
```

## 🚀 Como rodar localmente

### Pré-requisitos
- Node.js 18+
- npm

### 1. Backend

```bash
cd backend
npm install
npx prisma db push   # cria o banco SQLite
npm run dev          # inicia em http://localhost:3001
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev          # inicia em http://localhost:5173
```

Abra o navegador em: **http://localhost:5173**

## ✨ Funcionalidades

- ✅ Cadastro e login com JWT
- ✅ Dashboard com lista de currículos
- ✅ Editor dinâmico com Drag & Drop de seções e itens
- ✅ 3 templates profissionais (Moderno, Minimalista, Clássico)
- ✅ Pré-visualização em tempo real
- ✅ Auto-save (2 segundos após edição)
- ✅ Exportação para PDF
- ✅ Duplicar e excluir currículos
- ✅ Modo escuro/claro

## 🔧 Variáveis de Ambiente (backend/.env)

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="curriculo_app_supersecret_jwt_key_2024"
PORT=3001
```
