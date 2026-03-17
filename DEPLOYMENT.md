# Deployment Guide

## 1. File Upload
You must upload **ALL** files from your local project to the hosting directory (`public_html` or similar), **EXCEPT**:
-   `node_modules/` folder (Do NOT upload this).
-   `storage/logs/*.log` files (Optional, better to start fresh).

### Critical Folders to Upload:
-   `public/build/` (Contains the compiled assets like `manifest.json` and JS/CSS files). **This is the answer to your question.** Yes, this folder MUST be moved to hosting.
-   `vendor/` (Upload this ONLY if you cannot run `composer install` on the server).Ideally, you should run `composer install` on the server instead.
-   `.env.example` (To create your production `.env`).

## 2. Server Configuration
Once files are uploaded:

1.  **Environment File**:
    -   Duplicate `.env.example` and rename to `.env`.
    -   Open `.env` and set:
        -   `APP_ENV=production`
        -   `APP_DEBUG=false`
        -   `APP_URL=http://your-domain.com`
        -   Database credentials (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).

2.  **Dependencies (If not uploaded)**:
    -   Run in terminal: `composer install --optimize-autoloader --no-dev`

3.  **Application Keys & Migrations**:
    -   Run: `php artisan key:generate`
    -   Run: `php artisan migrate --force`

4.  **Storage Link**:
    -   Run: `php artisan storage:link` (Critical for product images to appear).

5.  **Optimization**:
    -   Run: `php artisan optimize`

## 3. Admin Access
-   Your developer account `syafrizalaf93@gmail.com` is protected and hidden.
-   You may need to seed the database or manually insert an admin user to access the panel initially.
