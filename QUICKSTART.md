# Быстрый старт

## Установка и запуск

```bash
# 1. Установите зависимости
npm install

# 2. Запустите dev сервер
npm run dev
```

Откройте браузер: http://localhost:3000

## Сборка для production

```bash
npm run build
npm run preview
```

## Деплой на Vercel

```bash
# Вариант 1: Через CLI
npm i -g vercel
vercel

# Вариант 2: Через GitHub
# 1. Создайте репозиторий на GitHub
# 2. Загрузите код
# 3. Подключите репозиторий на vercel.com
```

## Структура БЭМ

```
.slider                      # Блок
  .slider__container         # Элемент
  .slider__swiper            # Элемент
  .slider__button            # Элемент
  .slider__button--next      # Модификатор
  .slider__button--prev      # Модификатор

.product-card                # Блок
  .product-card__image       # Элемент
  .product-card__title       # Элемент
  .product-card__tag         # Элемент
  .product-card__button      # Элемент
```

## Адаптивность

- **Mobile** (320px+): 1 слайд
- **Tablet** (768px+): 2 слайда
- **Desktop** (1024px+): 3 слайда

## Технологии

✅ Nuxt 3
✅ Vue 3 (script setup)
✅ Swiper
✅ SCSS
✅ БЭМ
