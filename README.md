# Harvest Table

Портфолио-проект рецептного сайта на React, TailwindCSS и Sass. Приложение работает без собственного бэкенда и использует открытое API TheMealDB.

## Что внутри

- Поиск рецептов по названию.
- Фильтрация по категориям.
- Случайный рецепт в hero-блоке.
- Детальная карточка блюда с ингредиентами и инструкцией.
- Избранное в localStorage.
- Адаптивный интерфейс для desktop и mobile.

## Стек

- React 19
- TypeScript
- Vite
- TailwindCSS
- Sass
- React Router

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

## Публичный API

- Документация: https://www.themealdb.com/api.php
- Базовый URL: https://www.themealdb.com/api/json/v1/1/

## GitHub

Локальный git-репозиторий можно инициализировать так:

```bash
git init
git add .
git commit -m "Initial recipe portfolio app"
```

Для публикации на GitHub после создания пустого репозитория:

```bash
git remote add origin <YOUR_GITHUB_REPO_URL>
git branch -M main
git push -u origin main
```
