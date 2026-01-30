# Todo App (Next.js + Supabase)

Простое Todo-приложение на **Next.js (App Router)** с backend на **Supabase**.

---

## Возможности

- Регистрация по Email + Password  
- Подтверждение email (confirmation link)  
- Авторизация через Google (OAuth)  
- Защищённые маршруты через middleware  
- Todos, привязанные к текущему пользователю (RLS)

---

## Технологии

- Next.js (App Router)
- Supabase (Auth + Postgres)
- TypeScript

---

## Аутентификация

### Email / Password
1. Пользователь регистрируется
2. Supabase отправляет письмо с подтверждением
3. Пользователь кликает по ссылке
4. Редирект на `/auth/callback`
5. Создаётся сессия и пользователь авторизован

## Переменные окружения

```env
SUPABASE_URL=...
SUPABASE_ANON_KEY=...

NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

```
## Getting Started

```bash
npm install
npm run dev

