<script setup>
defineProps({
    image: {
        type: String,
        required: true,
    },
});
</script>

<template>
    <div
        class="product-card-right-shape"
        :style="{ '--bg-image': `url(${image})` }"
    ></div>
</template>

<style lang="scss" scoped>
@import "@/assets/styles/breakpoints";

.product-card-right-shape {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    clip-path: url(#clip-right);
    overflow: hidden;

    // Псевдоэлемент для фонового изображения
    &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: var(--bg-image);
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        transition: transform 0.6s ease;
        transform-origin: center;
        will-change: transform; /* Оптимизация производительности анимации */
    }
}

@include mobile {
    .product-card-right-shape {
        clip-path: url(#clip-right-mobile); /* Используем мобильный clip-path */
    }
}
</style>
