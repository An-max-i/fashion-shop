<script setup>
import { RouterLink } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useFavouritesStore } from '@/stores/favourites'

const favs = useFavouritesStore()

const handleImgError = (e) => {
  e.target.src = '/images/01.jpg'
}
</script>

<template>
  <AppHeader />

  <main class="mx-auto min-h-[60vh] max-w-6xl px-6 py-10">
    <div class="mb-9 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-black tracking-wider">FAVOURITE</h1>
        <p class="mt-1 text-sm text-neutral-500">Сохранено вещей: {{ favs.count }}</p>
      </div>
    </div>

    <div v-if="!favs.items.length" class="rounded-3xl bg-[#F4F6F5] p-14 text-center">
      <p class="mb-4 text-lg font-semibold text-neutral-600">
        Вы ещё не добавили ни одной вещи в избранное
      </p>
      <RouterLink
        to="/catalog"
        class="inline-block rounded-xl bg-black px-8 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800"
      >
        Перейти в каталог
      </RouterLink>
    </div>

    <div v-else class="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
      <article
        v-for="item in favs.items"
        :key="item._id"
        @click="$router.push('/product/' + item._id)"
        class="group cursor-pointer transition hover:-translate-y-1"
      >
        <div class="relative mb-4 h-96 overflow-hidden rounded-2xl bg-[#FBF5D4]">
          <img
            :src="item.image || '/images/01.jpg'"
            :alt="item.title"
            @error="handleImgError"
            class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />

          <div class="absolute top-4 right-4 left-4 flex items-center justify-between">
            <span class="rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase">
              {{ item.category }}
            </span>
            <button
              @click.stop="favs.toggleFavourite(item)"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base shadow-xs transition hover:scale-110"
              title="Убрать из избранного"
            >
              ❤️
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-lg font-semibold text-black">{{ item.title }}</h3>
            <p class="text-sm text-neutral-500">
              Explore Now! • <span class="font-semibold text-black">${{ item.price }}</span>
            </p>
          </div>
          <span class="text-2xl text-neutral-500 transition group-hover:translate-x-1">→</span>
        </div>
      </article>
    </div>
  </main>

  <AppFooter />
</template>
