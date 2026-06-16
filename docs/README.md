# E-commerce Backend

## Cấu trúc thư mục

```
ecommerce-backend/
├── docs/
├── src/
│   ├── configs/       # Cấu hình (PostgreSQL, ...)
│   ├── controllers/   # Xử lý request/response
│   ├── helpers/       # Hàm tiện ích (check connect, ...)
│   ├── models/        # Database models / queries
│   ├── services/      # Business logic
│   ├── utils/         # Tiện ích chung
│   └── app.js         # Khởi tạo Express app
├── .env
├── .gitignore
├── package.json
└── server.js          # Entry point
```

## Chạy dự án

```bash
npm install
npm run dev
```
