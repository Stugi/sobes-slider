<script setup>
defineProps({
    title: {
        type: String,
        required: true,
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
            <clipPath id="clip-left" clipPathUnits="objectBoundingBox">
                <path
                    d="M0,0.128 C0,0.057 0.04,0 0.09,0 L0.945,0 C0.981,0 1.007,0.047 0.997,0.095 L0.848,0.942 C0.841,0.976 0.82,1 0.797,1 L0.09,1 C0.04,1 0,0.943 0,0.872 Z"
                />
            </clipPath>
        </defs>
    </svg>

    <div class="product-card">
        <!-- Левая часть -->
        <div class="product-card__content">
            <div class="product-card__tag">
                {{ tag }}
            </div>
            <h3 class="product-card__title">
                {{ title }}
            </h3>
            <button class="product-card__button" aria-label="Подробнее">
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M5 12H19M19 12L12 5M19 12L12 19"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </button>
        </div>

        <!-- Правая часть -->
        <div class="product-card__image-wrapper">
            <svg
                class="product-card__image-svg"
                viewBox="0 0 202 208"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
            >
                <defs>
                    <mask
                        id="mask-right"
                        style="mask-type: alpha"
                        maskUnits="userSpaceOnUse"
                        x="4"
                        y="0"
                        width="198"
                        height="208"
                    >
                        <path
                            d="M48.7548 15.0909C51.0019 6.21605 58.988 0 68.1429 0H176.054C189.861 0 201.054 11.1929 201.054 25V182.644C201.054 196.451 189.861 207.644 176.054 207.644H19.2714C9.49419 207.644 2.3304 198.44 4.73027 188.962L48.7548 15.0909Z"
                            fill="url(#paint0_linear)"
                        />
                    </mask>
                    <pattern
                        id="pattern-image"
                        patternContentUnits="objectBoundingBox"
                        width="1"
                        height="1"
                    >
                        <image
                            :xlink:href="image"
                            x="-0.0912609"
                            y="0"
                            width="1.18252"
                            height="1"
                            preserveAspectRatio="xMidYMid slice"
                        />
                    </pattern>
                    <linearGradient
                        id="paint0_linear"
                        x1="100.284"
                        y1="139.613"
                        x2="100.284"
                        y2="12.144"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stop-color="#E7E0D5" />
                        <stop offset="1" stop-color="#D3C5B0" />
                    </linearGradient>
                </defs>
                <g mask="url(#mask-right)">
                    <rect
                        x="-8.27539"
                        y="-9.75391"
                        width="329.085"
                        height="218.898"
                        fill="url(#pattern-image)"
                    />
                </g>
            </svg>

            <div class="product-card__location">
                <svg
                    width="14"
                    height="18"
                    viewBox="0 0 14 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M7 9.5C8.38071 9.5 9.5 8.38071 9.5 7C9.5 5.61929 8.38071 4.5 7 4.5C5.61929 4.5 4.5 5.61929 4.5 7C4.5 8.38071 5.61929 9.5 7 9.5Z"
                        fill="#6B8EC8"
                    />
                    <path
                        d="M7 1C3.68629 1 1 3.68629 1 7C1 10.5 7 16.5 7 16.5C7 16.5 13 10.5 13 7C13 3.68629 10.3137 1 7 1Z"
                        stroke="#6B8EC8"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
                {{ project }}
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
/* --- НАСТРОЙКИ ГЕОМЕТРИИ --- */
$card-height: 13rem; /* Высота карточки */
$radius: 2.5rem; /* Скругление углов (40px) */
$cut-size: 6.5rem; /* <-- УВЕЛИЧИЛ: Сильный наклон диагонали */
$gap: 4rem; /* Белый разрыв между блоками (16px) */

.product-card {
    display: flex;
    align-items: flex-end;
    width: 100%;
    height: $card-height;
    position: relative;
    transition: filter 0.3s ease;
    border-radius: $radius;
    overflow: hidden;

    &:hover {
        .product-card__button {
            background-color: #1c1d21;
            color: #ffffff;
        }
    }

    /* --- ЛЕВАЯ ЧАСТЬ --- */
    &__content {
        flex: 1.4;
        background-color: #f0f2f5;
        padding: 2.5rem;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        height: 12.25rem;
        clip-path: url(#clip-left);
        z-index: 2;
    }

    &__tag {
        background-color: #7290ba;
        color: #ffffff;
        font-family: "Inter", sans-serif;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        padding: 0.625rem 1.125rem;
        border-radius: 0.75rem;
        margin-bottom: 1.5rem;
        display: inline-block;
    }

    &__title {
        font-family: "Inter", sans-serif;
        font-size: 1.875rem;
        font-weight: 700;
        line-height: 1.1;
        text-transform: uppercase;
        color: #1c1d21;
        margin: 0;
        margin-bottom: auto;
        width: 100%;
    }

    &__button {
        width: 4rem;
        height: 4rem;
        border: none;
        border-radius: 1.25rem;
        background-color: #ffffff;
        color: #1c1d21;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;

        svg {
            width: 1.5rem;
            height: 1.5rem;
            transition: transform 0.3s ease;
        }
    }

    /* --- ПРАВАЯ ЧАСТЬ --- */
    &__image-wrapper {
        flex: 1;
        position: relative;
        display: flex;
        align-items: flex-end;
        justify-content: flex-end;
        padding: 1.5rem;
        height: 100%;

        /*
       Тянем блок влево на ширину среза,
       но добавляем размер щели ($gap), чтобы блоки не соприкасались.
    */
        margin-left: calc((#{$cut-size} * -1) + #{$gap});

        z-index: 1;
    }

    &__image-svg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
    }

    &__location {
        background-color: #ffffff;
        color: #1c1d21;
        font-family: "Inter", sans-serif;
        font-size: 0.8125rem;
        font-weight: 700;
        text-transform: uppercase;
        padding: 0.75rem 1.5rem;
        border-radius: 2rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        letter-spacing: 0.03em;
        position: relative;
        z-index: 1;

        svg {
            flex-shrink: 0;
        }
    }
}

/* АДАПТИВНОСТЬ */
@media (max-width: 1024px) {
    .product-card {
        flex-direction: column;
        height: auto;
        align-items: flex-end;

        &__content {
            width: 100%;
            flex: auto;
            height: auto;
            padding: 2rem 1.5rem;
            padding-bottom: 2.5rem;
            padding-right: 2.5rem;
            clip-path: none;
            border-radius: $radius $radius 0 0;
        }

        &__title {
            font-size: 1.5rem;
            margin-bottom: 2rem;
        }

        &__image-wrapper {
            width: 100%;
            height: 16rem;
            margin-left: 0;
        }

        &__image-svg {
            border-radius: 0 0 $radius $radius;
        }
    }
}
</style>
