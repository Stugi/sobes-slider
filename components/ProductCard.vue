<script setup>
import ProductCardLeft from "./ProductCard/ProductCardLeft.vue";
import ProductCardRight from "./ProductCard/ProductCardRight.vue";

defineProps({
    title: {
        type: String,
        required: false,
        default: "СЕРТИФИКАТ НА МЕБЕЛЬ В ПОДАРОК",
    },
    tag: {
        type: String,
        required: true,
        default: "ДО 12 ИЮНЯ 2025",
    },
    project: {
        type: String,
        required: true,
        default: "ЛЕГИОН",
    },
    image: {
        type: String,
        required: true,
        default:
            "https://images.unsplash.com/photo-1600596542815-27b88e54e690?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
});
</script>

<template>
    <!-- SVG для clip-path -->
    <svg width="0" height="0" style="position: absolute">
        <defs>
            <!-- Левая часть - Desktop -->
            <clipPath id="clip-left" clipPathUnits="objectBoundingBox">
                <path
                    d="M0,0.128 C0,0.057 0.04,0 0.09,0 L0.945,0 C0.981,0 1.007,0.047 0.997,0.095 L0.848,0.942 C0.841,0.976 0.82,1 0.797,1 L0.09,1 C0.04,1 0,0.943 0,0.872 Z"
                />
            </clipPath>

            <!-- Правая часть - Desktop -->
            <clipPath id="clip-right" clipPathUnits="objectBoundingBox">
                <path
                    d="M0.241,0.073 C0.252,0.03 0.292,0 0.338,0 L0.873,0 C0.941,0 0.996,0.057 0.996,0.128 L0.996,0.879 C0.996,0.95 0.941,1 0.873,1 L0.095,1 C0.047,1 0.011,0.955 0.023,0.91 L0.241,0.073 Z"
                />
            </clipPath>

            <!-- Левая часть - Mobile (230x158) -->
            <clipPath id="clip-left-mobile" clipPathUnits="objectBoundingBox">
                <path
                    d="M0,0.095 C0,0.042 0.029,0 0.065,0 L0.935,0 C0.971,0 1,0.042 1,0.095 L1,0.799 C1,0.848 0.973,0.889 0.94,0.893 L0.071,0.998 C0.033,1.003 0,0.961 0,0.904 L0,0.095 Z"
                />
            </clipPath>

            <!-- Правая часть - Mobile (230x132) -->
            <clipPath id="clip-right-mobile" clipPathUnits="objectBoundingBox">
                <path
                    d="M0,0.249 C0,0.19 0.026,0.141 0.06,0.136 L0.929,0.01 C0.968,0.005 1,0.057 1,0.123 L1,0.886 C1,0.949 0.971,1 0.935,1 L0.065,1 C0.029,1 0,0.949 0,0.886 L0,0.249 Z"
                />
            </clipPath>
        </defs>
    </svg>

    <div class="product-card">
        <ProductCardLeft :tag="tag" :title="title" />
        <ProductCardRight :image="image" :project="project" />
    </div>
</template>

<style lang="scss" scoped>
@import "@/assets/styles/colors";
@import "@/assets/styles/breakpoints";

.product-card {
    display: flex;
    align-items: flex-end;
    width: 31.25rem; /* 500px - фиксированная ширина */
    height: 13rem;
    cursor: pointer;
    flex-shrink: 0; /* Запрещаем сжатие */

    // Hover эффект для левой части - инверсия цветов
    &:hover {
        :deep(.product-card-left) {
            background: $gradient-hover;

            .product-card-left__tag {
                background: $color-white;
                color: $color-dark;
            }

            .product-card-left__title {
                color: $color-white;
            }

            .product-card-left__button {
                background-color: $color-white;
                color: $color-dark;
            }
        }

        // Zoom эффект для изображения в правой части
        // Увеличиваем псевдоэлемент ::before, сам контейнер остается неизменным
        :deep(.product-card-right-shape::before) {
            transform: scale(1.15);
        }
    }
}

@include mobile {
    .product-card {
        width: 14.375rem; /* 230px - фиксированная ширина на мобильных */
        height: 17.3125rem; /* 277px - фиксированная высота на мобильных */
        flex-direction: column;
        align-items: flex-end;
        flex-shrink: 0; /* Запрещаем сжатие */
    }
}
</style>
