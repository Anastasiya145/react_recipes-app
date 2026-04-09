# Harvest Table

A recipe portfolio project built with React, TailwindCSS, and Sass, backed by a custom Node.js API and PostgreSQL database.

## Architecture

- `src/` contains the React frontend.
- `server/` contains the Node.js API, SQL-backed repository layer, and PostgreSQL seed logic.
- `docker-compose.yml` starts a local PostgreSQL instance for development.

## Features

- Search recipes by name.
- Filter meals by category.
- Show a random recipe in the hero section.
- Open a detailed meal view with ingredients and instructions.
- Save favorites in localStorage.
- Responsive interface for desktop and mobile.

## Stack

- React 19
- TypeScript
- Vite
- TailwindCSS
- Sass
- React Router

## Run locally

```bash
npm install
npm --prefix server install
copy server/.env.example server/.env
docker compose up -d
npm --prefix server run db:setup
npm --prefix server run db:seed
npm run dev:full
```

## Build

```bash
npm run build
npm run build:server
```

## Public API

- Frontend requests `/api` through Vite proxy in development.
- Backend routes:
  - `GET /api/health`
  - `GET /api/categories`
  - `GET /api/meals?category=Seafood`
  - `GET /api/meals?search=salmon`
  - `GET /api/meals/random`
  - `GET /api/meals/:mealId`

## GitHub

You can initialize a local git repository like this:

```bash
git init
git add .
git commit -m "Initial recipe portfolio app"
```

To publish it on GitHub after creating an empty repository:

```bash
git remote add origin <YOUR_GITHUB_REPO_URL>
git branch -M main
git push -u origin main
```
