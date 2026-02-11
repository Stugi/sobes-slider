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
        :style="{ backgroundImage: `url(${image})` }"
    ></div>
</template>

<style lang="scss" scoped>
.product-card-right-shape {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    clip-path: url(#clip-right);
    transition: transform 0.6s ease;
    transform-origin: center;
}
</style>
