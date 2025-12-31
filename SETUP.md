# Cosmic Chronicles - Setup Guide

## Prerequisites
- PHP 8.2 or higher
- Composer
- Node.js and npm
- XAMPP (or any PHP server)

## Setup Instructions

### 1. Install PHP Dependencies
```bash
composer install
```

### 2. Install Node Dependencies
```bash
npm install --legacy-peer-deps
```

**Note:** We use `--legacy-peer-deps` because `react-helmet-async` doesn't officially support React 19 yet, but it works fine with this flag.

### 3. Environment Configuration
Make sure your `.env` file exists and is configured. If it doesn't exist, copy from `.env.example`:
```bash
cp .env.example .env
```

Generate application key:
```bash
php artisan key:generate
```

### 4. Database Setup
The project uses SQLite by default. Make sure `database/database.sqlite` exists:
```bash
touch database/database.sqlite
```

Run migrations:
```bash
php artisan migrate
```

### 5. Build Assets
For development:
```bash
npm run dev
```

For production:
```bash
npm run build
```

### 6. Start the Server

**Option 1: Using Laravel's built-in server**
```bash
php artisan serve
```
Then visit: http://localhost:8000

**Option 2: Using XAMPP**
1. Make sure XAMPP Apache is running
2. Access via: http://localhost/cosmic-chronicles/public

**Note:** If using XAMPP, you'll need to run `npm run dev` in a separate terminal to compile assets in development mode.

## Development Workflow

1. Start Laravel server: `php artisan serve`
2. Start Vite dev server (in another terminal): `npm run dev`
3. Visit http://localhost:8000

## Troubleshooting

- If you see a blank page, make sure Vite dev server is running (`npm run dev`)
- If assets don't load, check that `public/hot` file exists (created by Vite)
- Clear Laravel cache: `php artisan cache:clear && php artisan config:clear`

