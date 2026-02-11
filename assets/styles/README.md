# Палитра цветов проекта

## Использование

Импортируйте файл `_colors.scss` в ваш компонент:

```scss
@import "@/assets/styles/colors";
```

## Доступные цвета

### Основные цвета
- `$color-primary` - #7290ba - Основной синий цвет (теги, акценты)
- `$color-dark` - #1c1d21 - Темный цвет (текст, кнопки при hover)
- `$color-white` - #ffffff - Белый цвет

### Фоновые цвета
- `$color-bg-light` - #f0f2f5 - Светло-серый фон (левая часть карточки)
- `$color-bg-beige-light` - #e7e0d5 - Светлый беж (градиент правой части)
- `$color-bg-beige-dark` - #d3c5b0 - Темный беж (градиент правой части)

### Цвета для иконок и акцентов
- `$color-icon-blue` - #6b8ec8 - Синий цвет для иконок

### Цвета текста
- `$color-text-primary` - #1c1d21 - Основной текст
- `$color-text-inverse` - #ffffff - Инверсный текст (белый)

### Цвета для навигации и пагинации
- `$color-nav-bg` - rgba(30, 30, 30, 0.4) - Фон кнопок навигации
- `$color-nav-bg-hover` - rgba(30, 30, 30, 0.7) - Фон кнопок навигации при hover
- `$color-pagination-inactive` - #d1d5db - Неактивная точка пагинации
- `$color-pagination-active` - #4b5563 - Активная точка пагинации

## Примеры использования

```scss
.my-component {
    background-color: $color-bg-light;
    color: $color-text-primary;

    &__button {
        background-color: $color-primary;
        color: $color-text-inverse;

        &:hover {
            background-color: $color-dark;
        }
    }
}
```
