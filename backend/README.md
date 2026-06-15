# Portfolio Platform — Backend

REST API на Node.js + Express + MongoDB.

## Требования

- Node.js 18+
- MongoDB (локально или Atlas)

## Установка

```bash
cd backend
npm install
```

## Переменные окружения

Скопируйте `.env` и при необходимости измените значения:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/portfolio_platform
JWT_SECRET=change_this_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
UPLOADS_PATH=uploads
MAX_FILE_SIZE=5242880
```

## Запуск

```bash
# Режим разработки (с hot-reload)
npm run dev

# Продакшен
npm start
```

## Проверка

После запуска откройте:

```
http://localhost:5000/api/health
```

Ожидаемый ответ:

```json
{
  "success": true,
  "message": "Portfolio Platform API is running",
  "data": {
    "status": "ok",
    "timestamp": "...",
    "environment": "development"
  }
}
```

## Структура

```
backend/
├── src/
│   ├── config/       # Конфигурация БД и env
│   ├── controllers/  # Контроллеры API
│   ├── middleware/   # Auth, roles, upload, errors
│   ├── models/       # Mongoose-модели
│   ├── routes/       # Маршруты API
│   ├── services/     # Бизнес-логика
│   ├── utils/        # Утилиты
│   ├── app.js        # Express-приложение
│   └── server.js     # Точка входа
├── uploads/          # Загруженные файлы
└── .env
```
