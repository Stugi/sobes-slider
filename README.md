# Product Slider - Тестовое задание

Слайдер продуктов, реализованный на Nuxt 3 с использованием библиотеки Swiper.

## Технологии

- **Vue 3** / **Nuxt 3** (script setup синтаксис)
- **JavaScript ES6+**
- **SCSS**
- **БЭМ методология**
- **Swiper** (библиотека для слайдера)
- **Адаптивная верстка** (mobile-first подход)

## Особенности

✅ Адаптивный слайдер с карточками продуктов
✅ Навигация: стрелки влево/вправо + пагинация (точки)
✅ БЭМ методология для именования классов
✅ Responsive дизайн (320px - 1920px+)
✅ Hover эффекты на карточках и кнопках
✅ Настраиваемое количество слайдов на разных экранах:
  - Mobile (320px+): 1 слайд
  - Tablet (768px+): 2 слайда
  - Desktop (1024px+): 3 слайда

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Деплой на Vercel

1. Установите Vercel CLI (опционально):
```bash
npm i -g vercel
```

2. Деплой проекта:
```bash
vercel
```

Или подключите GitHub репозиторий к Vercel через веб-интерфейс: https://vercel.com/new

## Структура проекта

```
sobes-slider/
├── app.vue                  # Главный компонент приложения
├── assets/
│   └── styles/
│       └── main.scss        # Глобальные стили
├── components/
│   └── ProductSlider.vue    # Компонент слайдера (БЭМ)
├── public/
│   └── images/              # Изображения для слайдов
├── nuxt.config.ts           # Конфигурация Nuxt
└── package.json
```

## Замена изображений

Placeholder изображения находятся в `/public/images/`.
Замените `product-1.svg`, `product-2.svg` и т.д. на реальные изображения из Figma макета.

## Дизайн

Макет Figma: [Тест_разработчик](https://www.figma.com/design/0SldvyVENbpMnKx2zDvTPi/%D0%A2%D0%B5%D1%81%D1%82_%D1%80%D0%B0%D0%B7%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%87%D0%B8%D0%BA)
