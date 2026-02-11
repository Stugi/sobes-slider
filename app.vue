<template>
  <div>
    <NuxtRouteAnnouncer />
    <ClientOnly>
      <ProductSlider />
      <template #fallback>
        <div style="min-height: 400px; display: flex; align-items: center; justify-content: center;">
          <p>Загрузка слайдера...</p>
        </div>
      </template>
    </ClientOnly>
  </div>
</template>
