<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useCartStore } from '@/stores/cart'
import { useFavouritesStore } from '@/stores/favourites'

const route = useRoute()
const cart = useCartStore()
const favs = useFavouritesStore()

const product = ref(null)
const loading = ref(true)
const selectedSize = ref('M')
const addedMessage = ref(false)

const sizes = ['S', 'M', 'L', 'XL']

const addToCart = () => {
  if (!product.value) return
  cart.addItem(product.value, selectedSize.value)
  addedMessage.value = true
  setTimeout(() => {
    addedMessage.value = false
  }, 2500)
}

const handleImgError = (e) => {
  e.target.src = '/images/01.jpg'
}

onMounted(async () => {
  try {
    const { data } = await axios.get(`http://localhost:5000/api/products/${route.params.id}`)
    product.value = data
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
    <RouterLink to="/catalog" class="mb-8 inline-block text-sm font-medium text-neutral-500 hover:text-black">
      ← Назад в каталог
    </RouterLink>

    <p v-if="loading" class="py-20 text-center text-lg">Загрузка товара...</p>
    <p v-else-if="!product" class="py-20 text-center text-lg text-red-600">Товар не найден</p>

    <div v-else class="grid grid-cols-1 gap-12 md:grid-cols-2">
      <div class="relative h-520px overflow-hidden rounded-3xl bg-[#F4F6F5]">
        <img
          :src="product.image || '/images/01.jpg'"
          :alt="product.title"
          @error="handleImgError"
          class="h-full w-full object-cover"
        />
        <span class="absolute top-5 left-5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase shadow-xs">
          {{ product.category }}
        </span>
      </div>

      <div class="flex flex-col justify-center">
        <span class="mb-2 text-xs font-bold tracking-widest text-neutral-400 uppercase">
          ART: {{ product._id.slice(-6).toUpperCase() }}
        </span>
        <h1 class="mb-4 text-4xl font-black tracking-tight">{{ product.title }}</h1>
        <p class="mb-6 text-3xl font-bold text-black">${{ product.price }}</p>

        <p class="mb-8 text-sm leading-relaxed text-neutral-600">
          Стильная модель из новой коллекции. Натуральные материалы, свободный крой и фирменное качество пошива для повседневного гардероба.
        </p>

        <div class="mb-8">
          <p class="mb-3 text-xs font-bold tracking-wider uppercase">Выберите размер:</p>
          <div class="flex gap-3">
            <button
              v-for="size in sizes"
              :key="size"
              @click="selectedSize = size"
              :class="
                selectedSize === size
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-300 bg-white text-black hover:border-black'
              "
              class="h-12 w-12 rounded-xl border-2 text-sm font-bold transition"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <button
            @click="addToCart"
            class="flex-1 rounded-xl bg-black px-8 py-4 text-base font-semibold text-white transition hover:bg-neutral-800 sm:flex-none sm:w-64"
          >
            Добавить в корзину
          </button>

          <button
            @click="favs.toggleFavourite(product)"
            class="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-neutral-200 text-xl transition hover:border-black"
            title="В избранное"
          >
            {{ favs.isFavourite(product._id) ? '❤️' : '🤍' }}
          </button>
        </div>

        <p v-if="addedMessage" class="mt-4 text-sm font-semibold text-green-700">
          ✓ Товар (размер {{ selectedSize }}) добавлен в корзину!
        </p>
      </div>
    </div>
  </main>

  <AppFooter />
</template>
