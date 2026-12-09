<script setup>
import { ref, onMounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useFavouritesStore } from '@/stores/favourites'

const favs = useFavouritesStore()
const products = ref([])
const loading = ref(true)

const newArrivals = computed(() => products.value.filter((i) => i.tag === 'new_arrival'))
const youngFavourites = computed(() => products.value.filter((i) => i.tag === 'young_favourite'))

const handleImgError = (e) => {
  e.target.src = '/images/01.jpg'
}

onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:5000/api/products')
    products.value = data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AppHeader />

  <main class="mx-auto min-h-[65vh] max-w-6xl px-6 py-10">
    <!-- Промо-шапка раздела FASHION -->
    <section class="mb-16 rounded-[36px] bg-black px-8 py-14 text-white md:px-16">
      <div class="max-w-2xl">
        <span class="mb-4 inline-block rounded-full bg-[#EBD96B] px-4 py-1 text-xs font-black tracking-widest text-black uppercase">
          SEASONAL DROPS 2026
        </span>
        <h1 class="mb-5 text-4xl leading-tight font-black tracking-tight md:text-6xl">
          CURATED <span class="text-[#EBD96B]">FASHION</span><br />COLLECTIONS
        </h1>
        <p class="mb-8 text-base text-neutral-300">
          Лимитированные дропы, капсульные линейки и главные хиты сезона, отобранные нашими дизайнерами.
        </p>
        <RouterLink
          to="/catalog"
          class="inline-block rounded-xl bg-[#EBD96B] px-8 py-4 text-sm font-black tracking-wider text-black uppercase transition hover:bg-white"
        >
          Открыть весь каталог →
        </RouterLink>
      </div>
    </section>

    <p v-if="loading" class="py-20 text-center text-lg">Загрузка коллекций...</p>

    <div v-else class="space-y-20">
      <!-- Капсула 1: New Arrivals -->
      <section>
        <div class="mb-8 flex items-end justify-between border-b border-neutral-200 pb-4">
          <div>
            <span class="text-xs font-bold tracking-widest text-neutral-400 uppercase">DROP 01</span>
            <h2 class="text-3xl font-black tracking-wider">NEW ARRIVALS CAPSULE</h2>
          </div>
          <span class="text-sm font-bold text-neutral-500">{{ newArrivals.length }} моделей</span>
        </div>

        <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          <article
            v-for="item in newArrivals"
            :key="item._id"
            @click="$router.push('/product/' + item._id)"
            class="group cursor-pointer transition hover:-translate-y-1"
          >
            <div class="relative mb-4 h-96 overflow-hidden rounded-2xl bg-[#F4F6F5]">
              <img
                :src="item.image || '/images/01.jpg'"
                :alt="item.title"
                @error="handleImgError"
                class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <button
                @click.stop="favs.toggleFavourite(item)"
                class="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base shadow-xs transition hover:scale-110"
              >
                {{ favs.isFavourite(item._id) ? '❤️' : '🤍' }}
              </button>
            </div>
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold text-black">{{ item.title }}</h3>
                <p class="text-sm text-neutral-500">
                  Limited Drop • <span class="font-semibold text-black">${{ item.price }}</span>
                </p>
              </div>
              <span class="text-2xl text-neutral-500 transition group-hover:translate-x-1">→</span>
            </div>
          </article>
        </div>
      </section>

      <!-- Капсула 2: Young's Favourite -->
      <section>
        <div class="mb-8 flex items-end justify-between border-b border-neutral-200 pb-4">
          <div>
            <span class="text-xs font-bold tracking-widest text-neutral-400 uppercase">DROP 02</span>
            <h2 class="text-3xl font-black tracking-wider">YOUNG'S FAVOURITE EDIT</h2>
          </div>
          <span class="text-sm font-bold text-neutral-500">{{ youngFavourites.length }} моделей</span>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
          <article
            v-for="item in youngFavourites"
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
              <button
                @click.stop="favs.toggleFavourite(item)"
                class="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base shadow-xs transition hover:scale-110"
              >
                {{ favs.isFavourite(item._id) ? '❤️' : '🤍' }}
              </button>
            </div>
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold text-black">{{ item.title }}</h3>
                <p class="text-sm text-neutral-500">
                  Bestseller • <span class="font-semibold text-black">${{ item.price }}</span>
                </p>
              </div>
              <span class="text-2xl text-neutral-500 transition group-hover:translate-x-1">→</span>
            </div>
          </article>
        </div>
      </section>
    </div>
  </main>

  <AppFooter />
</template>
