# Laravel + React + Tailwind (squelette minimal)

## Installation
1) Copier .env.example en .env
   ```bash
   cp .env.example .env
   ```
2) Installer les dépendances PHP
   ```bash
   composer install
   php artisan key:generate
   ```
3) Installer les dépendances front
   ```bash
   npm install
   ```
4) Lancer en dev (deux terminaux)
   ```bash
   php artisan serve
   npm run dev
   ```

## Notes
- Sessions sur fichiers (pas de DB nécessaire).
- La page d'accueil est une page Inertia React: `resources/js/Pages/Home.jsx`.
