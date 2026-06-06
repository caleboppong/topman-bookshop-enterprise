# Topman Bookshop Enterprise Management System

Developed by **CEM PAGES** for **Topman Book Centre**.

This starter project uses:

- React + TypeScript
- Vite
- Supabase PostgreSQL database
- Supabase Auth
- Supabase Storage-ready structure

## 1. Install Node.js

Install Node.js LTS from https://nodejs.org

Check installation:

```powershell
node --version
npm --version
```

## 2. Install project dependencies

Open this folder in VS Code, then run:

```powershell
npm install
```

## 3. Create Supabase project

1. Go to https://supabase.com
2. Create a new project
3. Open SQL Editor
4. Copy and run the SQL from `supabase/schema.sql`

## 4. Create login user

In Supabase:

Authentication → Users → Add user

Example:

Email: admin@topman.com
Password: Topman@12345

## 5. Add Supabase keys

Copy `.env.example` to `.env`.

Fill in:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Find these in Supabase:

Project Settings → API

## 6. Start the project

```powershell
npm run dev
```

Then open the local URL shown in the terminal.

## First Modules Included

- Login
- Dashboard
- Employee Management
- Attendance Clock In / Clock Out
- Payroll placeholder
- Inventory Management
- POS placeholder

## Branding

- System Name: Topman Bookshop
- Developer: CEM PAGES
- Client: Topman Book Centre
