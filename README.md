# Щоденці — Backend

Backend командного проєкту **CodeRise** для платформи «Щоденці».

## Технології

- Node.js та Express;
- MongoDB і Mongoose;
- CORS, dotenv, cookie-parser і Celebrate;
- pino-http для логування HTTP-запитів;
- pino-pretty для читабельних логів лише в development;
- ESLint і Nodemon.

## Структура

```text
src/
├── constants/
├── controllers/
├── db/
├── middlewares/
├── models/
├── routes/
├── services/
├── utils/
├── validations/
└── server.js
```

Папки предметних областей містять лише базову архітектуру. Контролери, сервіси, валідації та маршрути реалізуються учасниками команди у межах окремих завдань.

## Встановлення та запуск

```bash
npm ci
cp .env.example .env
npm run dev
```

Команди:

```bash
npm run dev          # запуск через Nodemon
npm start            # звичайний запуск
npm run lint         # перевірка ESLint
npm run format       # форматування Prettier
npm run format:check # перевірка Prettier
```

Після запуску перевірка стану сервера доступна за адресою `http://localhost:3000/health`.

## Поточний користувач

`GET /api/users/current` — приватний маршрут, який повертає поточного користувача
без поля `password`. Для запиту потрібні cookies `sessionId` та `accessToken`,
отримані після реєстрації або входу. Успішна відповідь має статус `200` і містить
об'єкт користувача. Якщо cookies відсутні, сесія недійсна чи прострочена або
користувач більше не існує, сервер повертає `401` з полем `message`.

Помилки автоматичного створення індексів MongoDB записуються через Pino:
назва моделі та код помилки. Значення документів і рядок підключення не логуються.
Це діагностичне повідомлення: `/health` не підтверджує успішність створення індексів.

## Змінні оточення

| Змінна            | Призначення                                        |
| ----------------- | -------------------------------------------------- |
| `NODE_ENV`        | Режим середовища; `development` вмикає pino-pretty |
| `PORT`            | Порт Backend-сервера                               |
| `MONGO_URL`       | Рядок підключення до MongoDB                       |
| `FRONTEND_DOMAIN` | Дозволені CORS origins, розділені комами           |

Файл `.env` не додається до Git. Секрети, cookies, authorization headers, паролі та токени не повинні потрапляти до логів.

## Render

Файл `render.yaml` підготовлений для окремого Backend-репозиторію. Після підключення репозиторію потрібно додати секретні значення `MONGO_URL` і `FRONTEND_DOMAIN`. Перевірка стану налаштована на `/health`.

## Git і Pull Request

1. Оновіть `main` і створіть окрему гілку для завдання.
2. Не працюйте безпосередньо в `main`.
3. Перед Pull Request виконайте `npm run lint`, `npm run format:check` і перевірте запуск сервера.
4. Дочекайтеся Code Review перед merge.
5. Зберігайте власні посилання на Pull Request у локальному файлі `pullRequests.txt`, по одному посиланню в рядку.

`pullRequests.txt` доданий до `.gitignore` і не повинен потрапляти до commit.
