# IndicAI

Plataforma de indicação de serviços que conecta indicadores a empresas, permitindo ganhar comissões por leads qualificados.

## 🚀 Tecnologias

- **Frontend**: React (Vite)
- **Backend**: Node.js (Express)
- **Banco de Dados**: PostgreSQL
- **ORM**: Prisma

## 🛠️ Pré-requisitos

- Node.js (v18+)
- PostgreSQL

## 📦 Instalação

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd Indicai
```

### 2. Configurar o Backend (Server)

```bash
cd server
npm install
```

Crie um arquivo `.env` na pasta `server` com as seguintes variáveis:

```env
PORT=5000
DATABASE_URL="postgresql://usuario:senha@localhost:5432/indicai?schema=public"
```

Configure o banco de dados com o Prisma:

```bash
npx prisma generate
npx prisma db push
```

### 3. Configurar o Frontend (Client)

```bash
cd ../client
npm install
```

## ▶️ Como Rodar

### 1. Inicie o Backend

```bash
cd server
npm run dev
```

O servidor rodará em `http://localhost:5000`.

### 2. Inicie o Frontend

Em um novo terminal:

```bash
cd client
npm run dev
```

A aplicação rodará em `http://localhost:5173`.

## 📄 Estrutura do Projeto

- `/client`: Aplicação React (Frontend)
- `/server`: API Node.js/Express (Backend)
