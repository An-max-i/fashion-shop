<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useFavouritesStore } from '@/stores/favourites'

const favs = useFavouritesStore()
const products = ref([])
const loading = ref(true)
const selectedCategory = ref('all')
const searchQuery = ref('')
const sortBy = ref('default')

const categories = [
  { id: 'all', label: 'All Clothes' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'coats', label: 'Coats & Parkas' },
  { id: 'tees', label: 'Tees & T-Shirts' },
  { id: 'trending', label: 'Trending' },
  { id: 'budget', label: 'Under $40' },
]

const filteredProducts = computed(() => {
  const list = products.value.filter((item) => {
    const matchesCategory =
      selectedCategory.value === 'all' || item.category === selectedCategory.value
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.value.trim().toLowerCase())
    return matchesCategory && matchesSearch
  })

  if (sortBy.value === 'price_asc') {
    return [...list].sort((a, b) => a.price - b.price)
  }
  if (sortBy.value === 'price_desc') {
    return [...list].sort((a, b) => b.price - a.price)
  }
  return list
})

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

  <main class="mx-auto min-h-[60vh] max-w-6xl px-6 py-10">
    <div class="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
      <div>
        <h1 class="text-4xl font-black tracking-tight">CATALOGUE</h1>
        <p class="mt-1 text-sm text-neutral-500">Найдено моделей: {{ filteredProducts.length }}</p>
      </div>

      <div class="flex flex-wrap gap-3">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Поиск по названию..."
          class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black sm:w-64"
        />
        <select
          v-model="sortBy"
          class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-medium outline-none focus:border-black"
        >
          <option value="default">По умолчанию</option>
          <option value="price_asc">Цена: по возрастанию</option>
          <option value="price_desc">Цена: по убыванию</option>
        </select>
      </div>
    </div>

    <div class="mb-10 flex flex-wrap gap-3">
      <button
        v-for="cat in categories"
        :key="cat.id"
        @click="selectedCategory = cat.id"
        :class="
          selectedCategory === cat.id
            ? 'bg-black text-white'
            : 'bg-[#F4F6F5] text-black hover:bg-[#EBD96B]'
        "
        class="rounded-full px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition"
      >
        {{ cat.label }}
      </button>
    </div>

    <p v-if="loading" class="py-20 text-center text-lg">Загрузка каталога...</p>

    <div
      v-else-if="!filteredProducts.length"
      class="rounded-3xl bg-[#F4F6F5] py-16 text-center text-neutral-600"
    >
      По вашему запросу ничего не найдено
    </div>

    <div v-else class="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
      <article
        v-for="item in filteredProducts"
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

          <div class="absolute top-4 right-4 left-4 flex items-center justify-between">
            <span class="rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase backdrop-blur-xs">
              {{ item.category }}
            </span>
            <button
              @click.stop="favs.toggleFavourite(item)"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base shadow-xs backdrop-blur-xs transition hover:scale-110"
              title="В избранное"
            >
              {{ favs.isFavourite(item._id) ? '❤️' : '🤍' }}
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
