# Product Management System

Sistem manajemen produk full-stack yang dibangun dengan **Next.js** untuk frontend dan **Laravel** untuk backend API. Aplikasi ini menyediakan fungsionalitas CRUD (Create, Read, Update, Delete) untuk mengelola produk dengan sistem autentikasi menggunakan Laravel Sanctum.

## 🚀 Teknologi Stack

### Frontend

- **Framework**: Next.js 15.4.6
- **Language**: TypeScript
- **Styling**: Bootstrap 5.3.7
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Authentication**: JWT Tokens with js-cookie

### Backend

- **Framework**: Laravel 12.x
- **Language**: PHP 8.2+
- **Database**: MySQL/PostgreSQL
- **Authentication**: Laravel Sanctum
- **Testing**: Pest PHP
- **Code Quality**: Laravel Pint

## 📋 Fitur Utama

- ✅ **Autentikasi Pengguna** (Login/Register/Logout)
- ✅ **Manajemen Produk** (CRUD Operations)
- ✅ **Upload Gambar Produk**
- ✅ **Dashboard Responsif**
- ✅ **Validasi Form**
- ✅ **Notifikasi Real-time**
- ✅ **API RESTful**
- ✅ **Testing Suite**

## 🗂️ Struktur Proyek

```
product-management/
├── api-backend/          # Laravel Backend API
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   └── Providers/
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── factories/
│   ├── routes/
│   │   ├── api.php
│   │   └── web.php
│   └── config/
├── frontend/             # Next.js Frontend
│   ├── app/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   └── layout.tsx
│   ├── components/
│   └── context/
└── README.md
```

## 🛠️ Instalasi dan Setup

### Prerequisites

- Node.js (v18 atau lebih tinggi)
- PHP 8.2+
- Composer
- MySQL/PostgreSQL
- Git

### 1. Clone Repository

```bash
git clone https://github.com/Brynnnn12/product-management.git
cd product-management
```

### 2. Setup Backend (Laravel)

```bash
# Masuk ke direktori backend
cd api-backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Konfigurasi database di file .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=product_management
# DB_USERNAME=your_username
# DB_PASSWORD=your_password

# Run migrations
php artisan migrate

# Generate Sanctum secret key
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# Start development server
php artisan serve
```

Backend akan berjalan di: `http://localhost:8000`

### 3. Setup Frontend (Next.js)

```bash
# Masuk ke direktori frontend
cd frontend

# Install dependencies
npm install

# Copy environment file dan konfigurasi
cp .env.example .env.local

# Konfigurasi API endpoint di .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Start development server
npm run dev
```

Frontend akan berjalan di: `http://localhost:3000`

## 🗄️ Database Schema

### Products Table

```sql
id              BIGINT (Primary Key)
title           VARCHAR(255)
description     TEXT
banner_image    VARCHAR(220) NULLABLE
cost            INTEGER NULLABLE
user_id         BIGINT (Foreign Key ke users table)
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### Users Table

```sql
id              BIGINT (Primary Key)
name            VARCHAR(255)
email           VARCHAR(255) UNIQUE
password        VARCHAR(255)
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

## 🔧 API Endpoints

### Authentication

- `POST /api/register` - Registrasi user baru
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user

### Products

- `GET /api/products` - Ambil semua produk
- `GET /api/products/{id}` - Ambil detail produk
- `POST /api/products` - Buat produk baru
- `PUT /api/products/{id}` - Update produk
- `DELETE /api/products/{id}` - Hapus produk

## 🧪 Testing

### Backend Testing (Laravel)

```bash
cd api-backend

# Run all tests
php artisan test

# Run tests with coverage
php artisan test --coverage
```

### Frontend Testing (Next.js)

```bash
cd frontend

# Run ESLint
npm run lint

# Build production
npm run build
```

## 📱 Fitur Frontend

### Pages

- **Landing Page** - Halaman utama
- **Authentication** - Login/Register
- **Dashboard** - Manajemen produk
- **Product Detail** - Detail produk

### Components

- **Navbar** - Navigasi responsif
- **Loader** - Loading indicator
- **Product Cards** - Display produk
- **Forms** - Form input dengan validasi

## 🔐 Authentication Flow

1. User melakukan registrasi/login
2. Backend mengirim token Sanctum
3. Frontend menyimpan token di cookie
4. Token disertakan dalam setiap API request
5. Backend memvalidasi token untuk akses protected routes

## 🚀 Deployment

### Backend (Laravel)

1. Setup server dengan PHP 8.2+
2. Configure web server (Nginx/Apache)
3. Set environment variables
4. Run migrations: `php artisan migrate --force`
5. Optimize: `php artisan optimize`

### Frontend (Next.js)

1. Build production: `npm run build`
2. Deploy ke Vercel/Netlify/server
3. Set environment variables
4. Configure API endpoints

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 Development Notes

### Coding Standards

- Follow PSR-12 for PHP code
- Use TypeScript strict mode
- Implement proper error handling
- Add comments for complex logic

### Security Features

- CSRF protection
- SQL injection prevention
- XSS protection
- Input validation
- Password hashing

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Bryan** - [GitHub Profile](https://github.com/Brynnnn12)

## 📞 Support

Jika ada pertanyaan atau issue, silakan buat issue di GitHub repository atau hubungi developer.

---

**Happy Coding! 🎉**
