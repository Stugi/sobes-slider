<script setup>
import { ref } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon.vue";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon.vue";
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
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdnHJ6bPpz3aw7PjlhN02U8ASQA5ogiOToQ&s",
    },
    {
        id: 2,
        title: "Выгодное предложение на старте продаж",
        tag: "до 12 июня 2025",
        project: "Полет",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdnHJ6bPpz3aw7PjlhN02U8ASQA5ogiOToQ&s",
    },
    {
        id: 3,
        title: "Отделка в подарок при покупке",
        tag: "до 12 июня 2025",
        project: "Воскресенье",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdnHJ6bPpz3aw7PjlhN02U8ASQA5ogiOToQ&s",
    },
    {
        id: 4,
        title: "Паркинг в подарок при покупке",
        tag: "до 12 июня 2025",
        project: "Легион",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdnHJ6bPpz3aw7PjlhN02U8ASQA5ogiOToQ&s",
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

            <!-- Навигация с пагинацией -->
            <div class="slider__navigation">
                <button class="slider__nav-btn slider__nav-btn--prev">
                    <ArrowLeftIcon />
                </button>
                <div class="slider__pagination"></div>
                <button class="slider__nav-btn slider__nav-btn--next">
                    <ArrowRightIcon />
                </button>
            </div>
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
        overflow: visible;
    }

    &__slide {
        height: auto; /* Чтобы слайды были одинаковой высоты */
        display: flex; /* Для растягивания контента внутри */
    }

    &__navigation {
        position: absolute;
        top: 50%;
        right: 0;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 0; /* 12px между кнопками */
        z-index: 10;
        padding: 0.3rem;
        border-radius: 0.5rem;
        background-color: $color-nav-bg;
        backdrop-filter: blur(4px);
    }

    &__nav-btn {
        width: 3.125rem; /* 56px */
        height: 3.125rem;
        border-radius: 0.75rem;
        border: none;
        background-color: transparent;
        color: $color-white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        border-top: 1px solid $color-white;
        transition:
            background-color 0.3s ease,
            opacity 0.3s ease;

        svg {
            width: 1.5rem;
            height: 1.5rem;
        }

        &:hover:not(.swiper-button-disabled) {
            background-color: $color-nav-bg-hover;
        }

        &.swiper-button-disabled {
            opacity: 0.3;
            cursor: not-allowed;
            border-top: none;
        }
    }

    &__pagination {
        display: none; /* Скрываем стандартную пагинацию */
    }
}

@media (max-width: 768px) {
    .slider {
        padding: 2.5rem 0;

        &__wrapper {
            padding: 0 1.25rem; /* 20px */
        }
    }
}
</style>
