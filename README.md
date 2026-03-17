<p align="center">
  <img src="https://img.shields.io/badge/Laravel-12-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel 12" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Inertia.js-2-6C63FF?style=for-the-badge&logo=inertiajs&logoColor=white" alt="Inertia.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

<h1 align="center">☕ European Café Elegance</h1>

<p align="center">
  <strong>A premium, full-stack café website built with modern web technologies.</strong><br/>
  <em>Elegant design meets powerful content management — crafted for the De Raden café experience.</em>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-admin-panel">Admin Panel</a> •
  <a href="#-project-structure">Project Structure</a> •
  <a href="#-deployment">Deployment</a>
</p>

---

## ✨ Features

### 🌐 Public Website

| Feature | Description |
|---|---|
| **🏠 Dynamic Hero Section** | Full-screen hero with parallax Ken Burns animation, customizable title, subtitle, and CTA button |
| **ℹ️ About Section** | Rich storytelling section with dual-content blocks, image, and call-to-action |
| **⭐ Features Showcase** | Highlight café specialties with icon-based feature cards and staggered animations |
| **🍽️ Interactive Menu** | Browse the full menu with category filtering, real-time search, and product detail modals |
| **🛒 Shopping Cart** | Add items to cart with hot/cold temperature selection, quantity controls, and running total |
| **📱 WhatsApp Ordering** | One-click checkout that composes a complete order message and sends via WhatsApp |
| **🛵 GoFood Integration** | Direct link to order through GoFood for delivery convenience |
| **👨‍🍳 Team Section** | Meet the baristas and staff with profile cards, bios, and social media links |
| **📞 Contact Page** | Location, business hours, WhatsApp contact, and embedded Google Maps |
| **🔐 Authentication** | Full auth flow — register, login, forgot/reset password, email verification |

### ⚙️ Admin Dashboard

A comprehensive CMS to manage every aspect of the café website — **no code changes required**:

| Module | Capabilities |
|---|---|
| **Menu Management** | CRUD products with image upload, pricing, categories, favorite marking, and hot/cold options |
| **Category Management** | Create, reorder (move up/down), edit, and delete menu categories |
| **Hero Editor** | Update hero title, subtitle, background image, and CTA button |
| **About Editor** | Edit the café story, philosophy text, image, and call-to-action |
| **Feature Manager** | Add/edit/delete feature highlights with custom icons |
| **Team Manager** | Manage team member profiles, photos, roles, bios, and social links |
| **Contact Settings** | Update address, business hours, WhatsApp numbers, and Google Maps embed |
| **User Management** | Admin user CRUD with role-based access |
| **Profile Settings** | Update profile information, change password, and account deletion |

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **[Laravel 12](https://laravel.com)** | PHP framework — routing, ORM, migrations, authentication |
| **[Inertia.js v2](https://inertiajs.com)** | Server-driven SPA adapter bridging Laravel and React |
| **[Laravel Breeze](https://laravel.com/docs/starter-kits)** | Authentication scaffolding |
| **[Laravel Sanctum](https://laravel.com/docs/sanctum)** | API token authentication |
| **[Ziggy](https://github.com/tighten/ziggy)** | Named Laravel routes in JavaScript |
| **SQLite / MySQL** | Database engine (configurable via `.env`) |

### Frontend
| Technology | Purpose |
|---|---|
| **[React 18](https://react.dev)** | UI component library |
| **[TypeScript 5](https://www.typescriptlang.org)** | Static typing for reliability |
| **[Tailwind CSS 3](https://tailwindcss.com)** | Utility-first CSS with custom café theme |
| **[Radix UI](https://www.radix-ui.com)** | Accessible, unstyled UI primitives (25+ components) |
| **[Framer Motion](https://www.framer.com/motion)** | Production-grade animations and transitions |
| **[Lucide React](https://lucide.dev)** | Beautiful, consistent icon set |
| **[Recharts](https://recharts.org)** | Dashboard data visualization |
| **[React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev)** | Type-safe form validation |
| **[Embla Carousel](https://www.embla-carousel.com)** | Lightweight carousel component |
| **[Sonner](https://sonner.emilkowal.ski)** | Beautiful toast notifications |
| **[Vite 7](https://vite.dev)** | Lightning-fast build tooling and HMR |

### Design System
- 🎨 **Custom Coffee Palette** — Cream, espresso, coffee-light, coffee-medium HSL tokens
- ✒️ **Typography** — [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) for headings, [Inter](https://fonts.google.com/specimen/Inter) for body text
- 💫 **Animations** — Fade-up, fade-in, scale-in with staggered delay variants
- 🌙 **Dark Mode** — Full dark mode support via class-based toggling
- 📱 **Responsive** — Mobile-first design with adaptive layouts

---

## 🚀 Getting Started

### Prerequisites

| Requirement | Version |
|---|---|
| PHP | ≥ 8.2 |
| Composer | ≥ 2.x |
| Node.js | ≥ 18.x |
| npm | ≥ 9.x |

### Quick Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/european-cafe-elegance.git
cd european-cafe-elegance/laravel-app

# 2. One-command setup (installs dependencies, generates key, runs migrations, builds assets)
composer setup
```

### Manual Setup

```bash
# 1. Install PHP dependencies
composer install

# 2. Configure environment
cp .env.example .env
php artisan key:generate

# 3. Set up database
#    Default: SQLite (zero config)
#    For MySQL: Update DB_* values in .env
php artisan migrate

# 4. Create storage symlink (for uploaded images)
php artisan storage:link

# 5. Install frontend dependencies
npm install

# 6. Start development servers
composer dev
```

The `composer dev` command starts **four concurrent services**:

| Service | Description |
|---|---|
| 🌐 **Laravel Server** | `php artisan serve` on port 8000 |
| ⚡ **Vite Dev Server** | Hot module replacement for frontend |
| 📋 **Queue Worker** | Background job processing |
| 📜 **Log Viewer (Pail)** | Real-time log tailing |

Open your browser at **[http://localhost:8000](http://localhost:8000)** and enjoy!

---

## 🔑 Admin Panel

### Accessing the Dashboard

1. Register a new account at `/register`
2. Navigate to `/dashboard` after logging in
3. The admin panel provides card-based navigation to all management modules

### Content Management Modules

```
📊 Dashboard
├── ☕ Menu Management ────── /products
├── 📂 Category Management ── /categories
├── 🖼️ Hero Section ────────── /hero
├── 📄 About Us ─────────────── /about
├── ⭐ Feature Highlights ──── /features
├── 👥 Team Members ─────────── /teams
├── 📞 Contact & Location ──── /contact-setting
└── 👤 User Management ──────── /users
```

---

## 📁 Project Structure

```
laravel-app/
├── app/
│   ├── Http/Controllers/
│   │   ├── ProductController.php       # Menu CRUD
│   │   ├── HeroController.php          # Hero section editor
│   │   ├── AboutController.php         # About section editor
│   │   ├── FeatureController.php       # Features CRUD
│   │   ├── TeamController.php          # Team members CRUD
│   │   ├── ContactSettingController.php# Contact information
│   │   └── Admin/
│   │       ├── CategoryController.php  # Category management + reorder
│   │       └── UserController.php      # User administration
│   └── Models/
│       ├── Product.php                 # Menu items (favorites, temperature)
│       ├── Category.php                # Menu categories (ordered)
│       ├── Hero.php                    # Homepage hero content
│       ├── About.php                   # About section content
│       ├── Feature.php                 # Feature highlights
│       ├── Team.php                    # Team member profiles
│       └── ContactSetting.php          # Contact & location info
│
├── resources/js/
│   ├── Pages/
│   │   ├── Index.tsx                   # 🏠 Homepage (public)
│   │   ├── Menu.tsx                    # 🍽️ Full menu with cart
│   │   ├── Contact.tsx                 # 📞 Contact page
│   │   ├── Dashboard.tsx               # 📊 Admin dashboard
│   │   ├── Admin/                      # ⚙️ Admin CRUD pages
│   │   ├── Auth/                       # 🔐 Auth pages
│   │   └── Profile/                    # 👤 Profile management
│   └── Components/
│       ├── home/                       # Homepage sections
│       │   ├── HeroSection.tsx
│       │   ├── FeaturesSection.tsx
│       │   ├── FeaturedMenuSection.tsx
│       │   ├── AboutSection.tsx
│       │   └── TeamSection.tsx
│       ├── menu/                       # Menu components
│       ├── layout/                     # Header, Footer, Layout
│       └── ui/                         # Radix UI + Shadcn components
│
├── database/migrations/                # 16 migration files
├── routes/web.php                      # Route definitions
├── tailwind.config.js                  # Custom café theme
└── vite.config.js                      # Vite configuration
```

---

## 🌍 Deployment

### Shared Hosting

> **Note**: This app includes a built-in fallback for hosts where `symlink()` is disabled — uploaded images will still be served correctly.

```bash
# 1. Upload all files EXCEPT node_modules/ and storage/logs/*.log

# 2. Configure environment
cp .env.example .env
# Edit .env: APP_ENV=production, APP_DEBUG=false, APP_URL, DB credentials

# 3. Install dependencies (if composer available on server)
composer install --optimize-autoloader --no-dev

# 4. Generate key & run migrations
php artisan key:generate
php artisan migrate --force

# 5. Create storage link
php artisan storage:link

# 6. Optimize for production
php artisan optimize
```

### Important Files for Production

| File/Folder | Required | Notes |
|---|---|---|
| `public/build/` | ✅ Yes | Compiled JS/CSS assets |
| `vendor/` | ✅ Yes | PHP dependencies (or run `composer install` on server) |
| `.env` | ✅ Yes | Environment configuration |
| `node_modules/` | ❌ No | Not needed in production |

---

## 📋 Environment Variables

Key variables to configure in `.env`:

```env
APP_NAME="De Raden"               # Application name
APP_ENV=production                 # Environment setting
APP_DEBUG=false                    # Disable debug in production
APP_URL=https://your-domain.com    # Your domain URL

DB_CONNECTION=mysql                # Database driver
DB_HOST=127.0.0.1                  # Database host
DB_PORT=3306                       # Database port
DB_DATABASE=cafe_db                # Database name
DB_USERNAME=root                   # Database username
DB_PASSWORD=secret                 # Database password
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `composer setup` | Full project setup (install, key, migrate, build) |
| `composer dev` | Start all dev services concurrently |
| `composer test` | Run PHPUnit test suite |
| `npm run dev` | Start Vite dev server only |
| `npm run build` | Build production assets |

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>Crafted with ❤️ and ☕ for the De Raden café experience</strong><br/>
  <sub>Built with Laravel 12 · React 18 · TypeScript · Tailwind CSS · Inertia.js</sub>
</p>
