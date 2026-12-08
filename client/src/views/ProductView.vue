<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cart = useCartStore()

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
    <RouterLink
      to="/"
      class="mb-8 inline-block text-sm font-medium text-neutral-500 hover:text-black"
    >
      ← Назад на главную
    </RouterLink>

    <p v-if="loading" class="py-20 text-center text-lg">Загрузка товара...</p>
    <p v-else-if="!product" class="py-20 text-center text-lg text-red-600">Товар не найден</p>

    <div v-else class="grid grid-cols-1 gap-12 md:grid-cols-2">
      <div class="flex h-480px flex-col justify-between rounded-3xl bg-[#F4F6F5] p-8">
        <span class="w-fit rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase shadow-xs">
          {{ product.category }}
        </span>
        <div class="my-auto text-center">
          <div
            class="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-3xl bg-[#EBD96B] text-4xl font-black"
          >
            {{ product.title[0] }}
          </div>
          <p class="text-sm font-bold tracking-widest text-neutral-500 uppercase">
            {{ product.category }} collection
          </p>
        </div>
        <span class="text-right text-xs font-semibold text-neutral-400"
          >ART: {{ product._id.slice(-6) }}</span
        >
      </div>

      <div class="flex flex-col justify-center">
        <span class="mb-2 text-xs font-bold tracking-widest text-neutral-400 uppercase">
          {{ product.tag === 'new_arrival' ? 'New Arrival' : "Young's Favourite" }}
        </span>
        <h1 class="mb-4 text-4xl font-black tracking-tight">{{ product.title }}</h1>
        <p class="mb-6 text-3xl font-bold text-black">${{ product.price }}</p>

        <p class="mb-8 text-sm leading-relaxed text-neutral-600">
          Стильная модель из новой коллекции. Натуральные материалы, свободный крой и фирменное
          качество пошива для повседневного гардероба.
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

        <button
          @click="addToCart"
          class="w-full rounded-xl bg-black py-4 text-base font-semibold text-white transition hover:bg-neutral-800 md:w-72"
        >
          Добавить в корзину
        </button>

        <p v-if="addedMessage" class="mt-4 text-sm font-semibold text-green-700">
          ✓ Товар (размер {{ selectedSize }}) добавлен в корзину!
        </p>
      </div>
    </div>
  </main>

  <AppFooter />
</template>
