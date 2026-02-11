<script setup>
import ArrowRightIcon from "@/components/icons/ArrowRightIcon.vue";

defineProps({
    tag: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: false,
    },
});
</script>

<template>
    <div class="product-card-left">
        <div class="product-card-left__container">
            <div class="product-card-left__tag">
                {{ tag }}
            </div>
            <h3 class="product-card-left__title">
                {{ title }}
            </h3>
        </div>
        <div class="product-card-left__button-container">
            <button class="product-card-left__button" aria-label="Подробнее">
                <ArrowRightIcon />
            </button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
@import "@/assets/styles/colors";
@import "@/assets/styles/breakpoints";

.product-card-left {
    flex: 1.4;
    background-color: $color-bg-light;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    height: 12.25rem;
    clip-path: url(#clip-left);
    z-index: 2;
    transition: background-color 0.4s ease;

    &__container {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        height: 100%;
    }

    // &__button-container {
    //     display: flex;
    //     align-items: center;
    //     justify-content: flex-end;
    //     width: 100%;
    // }

    &__tag {
        background: $gradient-tag;
        color: $color-white;
        font-family: "Inter", sans-serif;
        font-size: 0.625rem;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0;
        padding: 0.562rem 0.8rem;
        border-radius: 0.5rem;
        margin-bottom: 0.5rem;
        transition: all 0.4s ease;
    }

    &__title {
        font-family: "Inter", sans-serif;
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.3;
        text-transform: uppercase;
        color: $color-text-primary;
        width: 100%;
        transition: color 0.4s ease;
    }

    &__button {
        width: 2.5rem;
        height: 2.5rem;
        border: none;
        border-radius: 0.5rem;
        background-color: $color-white;
        color: $color-dark;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease; // TODO: add transition

        &:hover {
            background-color: $color-blue !important;
            color: $color-white !important;
        }

        svg {
            width: 1.5rem;
            height: 1.5rem;
            transition: transform 0.3s ease;
        }
    }
}

@include mobile {
    .product-card-left {
        width: 100%;
        flex: none;
        height: 9.875rem; /* 158px - высота верхней части */
        padding: 0.5rem;
        clip-path: url(#clip-left-mobile); /* Используем мобильный clip-path */
        border-radius: 0; /* Убираем border-radius, так как используем clip-path */

        &__title {
            font-size: 0.875rem;
        }
    }
}
</style>
