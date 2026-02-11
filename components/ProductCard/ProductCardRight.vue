<script setup>
import ProductCardRightShape from "./ProductCardRightShape.vue";
import LocationIcon from "@/components/icons/LocationIcon.vue";

defineProps({
    image: {
        type: String,
        required: true,
    },
    project: {
        type: String,
        required: true,
    },
});
</script>

<template>
    <div class="product-card-right">
        <ProductCardRightShape :image="image" />

        <div class="product-card-right__location">
            <LocationIcon class="product-card-right__location-icon" />
            {{ project }}
        </div>
    </div>
</template>

<style lang="scss" scoped>
@import "@/assets/styles/colors";
@import "@/assets/styles/fonts";
@import "@/assets/styles/breakpoints";

.product-card-right {
    flex: 1;
    position: relative;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    padding: 0.625rem 0.5rem;
    height: 100%;
    margin-left: calc((6.5rem * -1) + 4rem);
    z-index: 1;

    --color-gradient-start: #{$color-bg-beige-light};
    --color-gradient-end: #{$color-bg-beige-dark};

    &__location {
        background-color: $color-white;
        color: $color-text-primary;
        font-family: $font-travels;
        font-size: 0.625rem;
        font-weight: 600;
        text-transform: uppercase;
        padding: 0.312rem 0.5rem;
        border-radius: 2rem;
        display: flex;
        align-items: center;
        gap: 0.25rem;
        letter-spacing: 0;
        position: relative;
        z-index: 1;
    }

    &__location-icon {
        flex-shrink: 0;
        color: $color-icon-blue;
    }
}

@include mobile {
    .product-card-right {
        justify-content: flex-start;
        width: 100%;
        height: 8.25rem; /* 132px - высота нижней части */
        margin-left: 0;
        margin-top: -0.8125rem; /* -13px перекрытие частей, как в вашем SVG */
    }
}
</style>
