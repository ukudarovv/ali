# Portfolio Platform

Веб-платформа для создания портфолио, поиска специалистов и публикации проектов.

**Репозиторий:** [github.com/ukudarovv/ali](https://github.com/ukudarovv/ali)

## Стек

| Часть | Технологии |
|-------|------------|
| Backend | Node.js, Express, MongoDB, Mongoose, JWT, Multer |
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES Modules) |

## Требования

- Node.js 18+
- MongoDB (локально, Atlas или in-memory для тестов)

## Быстрый старт

### 1. Клонировать репозиторий

```bash
git clone https://github.com/ukudarovv/ali.git
cd ali
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env   # Windows: copy .env.example .env
npm run seed           # создать admin-аккаунт
npm run dev
```

API: http://localhost:5000/api/health

### 3. Frontend

```bash
cd frontend
npx serve . -l 3000
```

Сайт: http://localhost:3000

---

## Запуск без установленного MongoDB

Если MongoDB не установлен локально, используйте in-memory базу:

```bash
cd backend
npm install
node scripts/dev-memory.js
```

Admin создаётся автоматически: `admin@platform.local` / `admin12345`

---

## Переменные окружения

Скопируйте `backend/.env.example` → `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/portfolio_platform
JWT_SECRET=change_this_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
UPLOADS_PATH=uploads
MAX_FILE_SIZE=5242880
```

---

## Тестовые аккаунты

После `npm run seed`:

| Роль | Email | Пароль |
|------|-------|--------|
| Admin | admin@platform.local | admin12345 |

Новых пользователей можно зарегистрировать на `/pages/register.html` (роли: applicant / employer).

---

## E2E-тесты (Playwright)

```bash
# Терминал 1
cd backend && node scripts/dev-memory.js

# Терминал 2
cd frontend && npx serve . -l 3000

# Терминал 3 (из корня проекта)
npm install
npx playwright install chromium
npx playwright test
```

---

## Структура проекта

```
ali/
├── backend/           # REST API
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── uploads/       # Загруженные файлы
│   └── scripts/       # dev-memory.js для тестов
├── frontend/          # Vanilla JS frontend
│   ├── pages/
│   ├── css/
│   └── js/
└── tests/             # Playwright E2E
```

---

## Основные страницы

| Страница | URL |
|----------|-----|
| Главная | http://localhost:3000 |
| Регистрация | /pages/register.html |
| Вход | /pages/login.html |
| Профиль | /pages/profile.html |
| Специалисты | /pages/specialists.html |
| Проекты | /pages/projects.html |
| Сообщения | /pages/messages.html |
| Админ-панель | /pages/admin.html |

---

## Функционал MVP

- Регистрация / вход (JWT)
- Профили (avatar, banner, resume, навыки, опыт, образование)
- Проекты (CRUD, скриншоты, каталог)
- Поиск специалистов и проектов
- Лайки и комментарии
- Личные сообщения (REST)
- Уведомления
- Новости (admin)
- Админ-панель (пользователи, статистика, реклама)
- Светлая / тёмная тема
