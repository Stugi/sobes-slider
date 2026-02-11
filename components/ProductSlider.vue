<script setup>
import { ref } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const modules = [Navigation, Pagination];

const slides = ref([
    {
        id: 1,
        title: "Сертификат на мебель в подарок",
        tag: "до 12 июня 2025",
        project: "Легион",
        image: "/images/product-1.svg",
    },
    {
        id: 2,
        title: "Выгодное предложение на старте продаж",
        tag: "до 12 июня 2025",
        project: "Полет",
        image: "/images/product-2.svg",
    },
    {
        id: 3,
        title: "Отделка в подарок при покупке",
        tag: "до 12 июня 2025",
        project: "Воскресенье",
        image: "/images/product-3.svg",
    },
    {
        id: 4,
        title: "Паркинг в подарок при покупке",
        tag: "до 12 июня 2025",
        project: "Легион",
        image: "/images/product-4.svg",
    },
]);
</script>

<template>
    <section class="slider">
        <div class="slider__wrapper">
            <Swiper
                :modules="modules"
                :slides-per-view="1"
                :space-between="20"
                :navigation="{
                    nextEl: '.slider__nav-btn--next',
                    prevEl: '.slider__nav-btn--prev',
                }"
                :pagination="{
                    el: '.slider__pagination',
                    clickable: true,
                }"
                :breakpoints="{
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    1280: {
                        slidesPerView: 3,
                        spaceBetween: 30, // ~48px
                    },
                }"
                class="slider__swiper"
            >
                <SwiperSlide
                    v-for="slide in slides"
                    :key="slide.id"
                    class="slider__slide"
                >
                    <ProductCard
                        :title="slide.title"
                        :tag="slide.tag"
                        :project="slide.project"
                        :image="slide.image"
                    />
                </SwiperSlide>
            </Swiper>

            <!-- Навигация -->
            <button class="slider__nav-btn slider__nav-btn--prev">
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M19 12H5M5 12L12 19M5 12L12 5"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </button>
            <button class="slider__nav-btn slider__nav-btn--next">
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

            <!-- Пагинация -->
            <div class="slider__pagination"></div>
        </div>
    </section>
</template>

<style lang="scss" scoped>
@import "@/assets/styles/colors";

.slider {
    background-color: $color-white;
    padding: 5rem 0; /* 80px */
    overflow: hidden;

    &__wrapper {
        max-width: 100rem; /* 1600px */
        margin: 0 auto;
        padding: 0 2.5rem; /* 40px */
        position: relative;
    }

    &__swiper {
        padding-bottom: 3.125rem; /* 50px под пагинацию */
        overflow: visible;
    }

    &__slide {
        height: auto; /* Чтобы слайды были одинаковой высоты */
        display: flex; /* Для растягивания контента внутри */
    }

    &__nav-btn {
        position: absolute;
        top: 40%;
        transform: translateY(-50%);
        width: 4rem; /* 64px */
        height: 4rem;
        border: none;
        border-radius: 50%;
        /* Полупрозрачный темный фон + блюр, как на макете */
        background-color: $color-nav-bg;
        backdrop-filter: blur(4px);
        color: $color-white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 10;
        transition: background-color 0.3s ease;

        svg {
            width: 1.5rem;
            height: 1.5rem;
        }

        &:hover {
            background-color: $color-nav-bg-hover;
        }

        &--prev {
            left: 0;
        }

        &--next {
            right: 0;
        }

        &.swiper-button-disabled {
            opacity: 0;
            pointer-events: none;
        }
    }

    &__pagination {
        display: flex;
        justify-content: center;
        gap: 0.5rem; /* 8px */
        margin-top: 0.625rem; /* 10px */

        :deep(.swiper-pagination-bullet) {
            width: 0.5rem;
            height: 0.5rem;
            background: $color-pagination-inactive;
            opacity: 1;
            border-radius: 50%;
            margin: 0 !important;
            transition: all 0.3s ease;
        }

        :deep(.swiper-pagination-bullet-active) {
            background: $color-pagination-active;
            width: 1.5rem; /* 24px */
            border-radius: 0.25rem; /* 4px */
        }
    }
}

@media (max-width: 768px) {
    .slider {
        padding: 2.5rem 0;

        &__wrapper {
            padding: 0 1.25rem; /* 20px */
        }

        &__nav-btn {
            display: none;
        }
    }
}
</style>
