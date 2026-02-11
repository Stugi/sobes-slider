# 🎠 Product Slider - Тестовое задание

Адаптивный слайдер с кастомными карточками недвижимости, реализованный на Vue 3 + Nuxt 3 с использованием Swiper.

## 📋 Технологии

- **Vue 3** (3.5.28) / **Nuxt 3** (3.21.1) - script setup синтаксис
- **JavaScript ES6+** - современный синтаксис
- **SCSS** (1.97.3) - препроцессор CSS
- **БЭМ методология** - структурированное именование классов
- **Swiper** (12.1.0) - современная библиотека слайдеров
- **Адаптивная верстка** - три breakpoint'а

## 🎯 Особенности реализации

### Архитектура
✅ **Script Setup синтаксис** - композиционный API Vue 3
✅ **Модульная структура** - разделение на подкомпоненты
✅ **БЭМ методология** - `.slider__nav-btn--prev`
✅ **SCSS переменные** - централизованные цвета и breakpoints

### Дизайн
✨ **SVG clip-path** - кастомные формы карточек (desktop/mobile)
🎨 **Градиенты** - плавные переходы цветов
🖼️ **Hover-эффекты** - инверсия цветов + zoom изображения
💫 **Backdrop-filter** - эффекты размытия

### Адаптивность
📱 **Mobile** (< 500px) - фиксированные карточки 230×277px
💻 **Tablet** (500-920px) - адаптивная ширина
🖥️ **Desktop** (1280px+) - фиксированные карточки 500px + кастомная навигация

### Навигация
🔘 **Вертикальные кнопки** - справа (только desktop)
👆 **Свайп-жесты** - на мобильных устройствах
🎯 **Disabled состояния** - для крайних позиций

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

## 📁 Структура проекта

```
sobes-slider/
├── app.vue                          # Корневой компонент (ClientOnly)
├── assets/
│   └── styles/
│       ├── _breakpoints.scss        # Breakpoints и миксины
│       ├── _colors.scss             # Цветовая палитра
│       ├── _fonts.scss              # Шрифты
│       └── main.scss                # Главный файл стилей
├── components/
│   ├── icons/                       # SVG иконки
│   │   ├── ArrowLeftIcon.vue       # ← иконка
│   │   ├── ArrowRightIcon.vue      # → иконка
│   │   └── LocationIcon.vue        # 📍 иконка
│   ├── ProductCard/                 # Подкомпоненты карточки
│   │   ├── ProductCardLeft.vue     # Левая часть (текст)
│   │   ├── ProductCardRight.vue    # Правая часть (изображение)
│   │   └── ProductCardRightShape.vue # SVG форма изображения
│   ├── ProductCard.vue              # Главный компонент карточки
│   └── ProductSlider.vue            # Компонент слайдера
├── nuxt.config.ts                   # Конфигурация Nuxt
├── package.json                     # Зависимости
└── README.md                        # Документация
```

## 🎨 Компоненты

### ProductSlider
Главный компонент слайдера с Swiper

**Особенности:**
- `slidesPerView: 'auto'` - автоматическое определение количества карточек
- `spaceBetween: 20` - 20px между карточками
- Кастомная навигация (вертикальные кнопки)
- Адаптивное отображение навигации

### ProductCard
Карточка акции с кастомной формой

**Props:**
```typescript
title: string      // Заголовок акции
tag: string        // Дата окончания (обязательно)
project: string    // Название ЖК (обязательно)
image: string      // URL изображения (обязательно)
```

**Особенности:**
- Разные SVG clip-path для desktop (сложная форма) и mobile (простая форма)
- Hover-эффекты: инверсия цветов + zoom изображения (scale 1.15)
- Фиксированные размеры: 500px (desktop), 230×277px (mobile)

## 📱 Breakpoints

```scss
// Значения
$breakpoint-mobile: 500px;
$breakpoint-tablet: 920px;
$breakpoint-desktop: 1280px;

// Использование миксинов
@include mobile { ... }   // max-width: 499px
@include tablet { ... }   // max-width: 919px
@include desktop { ... }  // min-width: 1280px
```

## 🎨 Цветовая схема

```scss
// Основные цвета
$color-white: #FFFFFF;
$color-dark: #1C1D21;
$color-blue: #7094C7;

// Градиенты
$gradient-tag: linear-gradient(90deg, #7094C7 0%, #7094C7 100%);
$gradient-hover: linear-gradient(135deg, #7094C7 0%, #5A7AB0 100%);

// Фон карточек
$color-bg-light: rgba(28, 29, 33, 0.06);
$color-bg-beige-light: #E7E0D5;
$color-bg-beige-dark: #D3C5B0;
```

## 🔧 Технические детали

### SSR и ClientOnly
Компонент `ProductSlider` обернут в `<ClientOnly>` для предотвращения ошибок при серверном рендеринге:

```vue
<ClientOnly>
  <ProductSlider />
  <template #fallback>
    <div>Загрузка слайдера...</div>
  </template>
</ClientOnly>
```

### Оптимизация производительности
- `will-change: transform` - GPU ускорение анимаций
- `backdrop-filter: blur(4px)` - эффекты размытия
- `flex-shrink: 0` - предотвращение сжатия карточек
- Оптимизированные SVG clip-path

### БЭМ примеры

```scss
.slider                    // Блок
.slider__wrapper          // Элемент
.slider__nav-btn          // Элемент
.slider__nav-btn--prev    // Модификатор

.product-card             // Блок
.product-card-left        // Элемент (подблок)
.product-card-left__title // Элемент элемента
```

## 📦 Деплой на Vercel

### Через веб-интерфейс
1. Загрузите проект на GitHub
2. Зайдите на https://vercel.com/new
3. Выберите репозиторий
4. Framework Preset: **Nuxt.js**
5. Deploy! 🚀

### Через CLI
```bash
npm i -g vercel
vercel
```

## 🔗 Ссылки

- **Макет Figma:** [Тест_разработчик](https://www.figma.com/design/0SldvyVENbpMnKx2zDvTPi/%D0%A2%D0%B5%D1%81%D1%82_%D1%80%D0%B0%D0%B7%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%87%D0%B8%D0%BA)
- **Nuxt 3 Docs:** https://nuxt.com/docs
- **Swiper Docs:** https://swiperjs.com/vue

## 📄 Лицензия

Тестовое задание

---

**Создано с ❤️ используя Vue 3 + Nuxt 3**
