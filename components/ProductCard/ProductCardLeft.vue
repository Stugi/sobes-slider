<script setup>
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
    </div>
</template>

<style lang="scss" scoped>
@import "@/assets/styles/colors";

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
    }

    &__title {
        font-family: "Inter", sans-serif;
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.3;
        text-transform: uppercase;
        color: $color-text-primary;
        width: 100%;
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
            background-color: $color-blue;
            color: $color-white;
        }

        svg {
            width: 1.5rem;
            height: 1.5rem;
            transition: transform 0.3s ease;
        }
    }
}

@media (max-width: 1024px) {
    .product-card-left {
        width: 100%;
        flex: auto;
        height: auto;
        padding: 2rem 1.5rem;
        padding-bottom: 2.5rem;
        padding-right: 2.5rem;
        clip-path: none;
        border-radius: 2.5rem 2.5rem 0 0;

        &__title {
            font-size: 1.5rem;
            margin-bottom: 2rem;
        }
    }
}
</style>
