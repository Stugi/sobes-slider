<script setup>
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
        <svg
            class="product-card-right__svg"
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
                    <stop stop-color="var(--color-gradient-start)" />
                    <stop offset="1" stop-color="var(--color-gradient-end)" />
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

        <div class="product-card-right__location">
            <svg
                width="14"
                height="18"
                viewBox="0 0 14 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="product-card-right__location-icon"
            >
                <path
                    d="M7 9.5C8.38071 9.5 9.5 8.38071 9.5 7C9.5 5.61929 8.38071 4.5 7 4.5C5.61929 4.5 4.5 5.61929 4.5 7C4.5 8.38071 5.61929 9.5 7 9.5Z"
                    fill="currentColor"
                />
                <path
                    d="M7 1C3.68629 1 1 3.68629 1 7C1 10.5 7 16.5 7 16.5C7 16.5 13 10.5 13 7C13 3.68629 10.3137 1 7 1Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            {{ project }}
        </div>
    </div>
</template>

<style lang="scss" scoped>
@import "@/assets/styles/colors";

.product-card-right {
    flex: 1;
    position: relative;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    padding: 1.5rem;
    height: 100%;
    margin-left: calc((6.5rem * -1) + 4rem);
    z-index: 1;

    --color-gradient-start: #{$color-bg-beige-light};
    --color-gradient-end: #{$color-bg-beige-dark};

    &__svg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
    }

    &__location {
        background-color: $color-white;
        color: $color-text-primary;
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
    }

    &__location-icon {
        flex-shrink: 0;
        color: $color-icon-blue;
    }
}

@media (max-width: 1024px) {
    .product-card-right {
        width: 100%;
        height: 16rem;
        margin-left: 0;

        &__svg {
            border-radius: 0 0 2.5rem 2.5rem;
        }
    }
}
</style>
