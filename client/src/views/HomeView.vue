<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import ProductSlider from '@/components/ProductSlider.vue'
import { useFavouritesStore } from '@/stores/favourites'

const favs = useFavouritesStore()
const products = ref([])
const loading = ref(true)
const error = ref(null)
const email = ref('')
const subscribeMessage = ref('')
const subscribeError = ref(false)

const brandLogos = [
  { name: 'H&M', src: '/images/HM.png' },
  { name: 'OBEY', src: '/images/Obey.png' },
  { name: 'Shopify', src: '/images/Shopify.png' },
  { name: 'Lacoste', src: '/images/Lacoste.png' },
  { name: 'Levis', src: '/images/Levis.png' },
  { name: 'Amazon', src: '/images/Amazon.png' },
]

const newArrivals = computed(() => products.value)
const youngFavourites = computed(() => products.value.filter((i) => i.tag === 'young_favourite'))

const handleSubscribe = async () => {
  if (!email.value.trim()) return
  subscribeMessage.value = ''
  subscribeError.value = false
  try {
    const { data } = await axios.post('http://localhost:5000/api/subscribe', { email: email.value })
    subscribeMessage.value = data.message
    email.value = ''
  } catch (err) {
    subscribeError.value = true
    subscribeMessage.value = err.response?.data?.message || 'Ошибка при отправке email'
  }
}

onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:5000/api/products')
    products.value = data
  } catch (err) {
    error.value = 'Не удалось загрузить товары с сервера'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AppHeader />
  <main>
    <!-- 1. Главный баннер -->
    <section class="mx-auto mb-12 max-w-6xl px-6">
      <div class="flex flex-col items-center justify-between gap-10 rounded-[36px] bg-[#F4F6F5] px-8 pt-10 md:flex-row md:px-16">
        <div class="max-w-md pb-10">
          <h1 class="mb-5 text-4xl leading-[1.15] font-black tracking-tight md:text-6xl">
            <span class="inline-block -rotate-2 bg-white px-3">LET'S</span><br />
            EXPLORE<br />
            <span class="inline-block -rotate-2 bg-[#EBD96B] px-3">UNIQUE</span><br />
            CLOTHES.
          </h1>
          <p class="mb-7 text-base text-neutral-800 md:text-lg">
            Live for Influential and Innovative fashion!
          </p>
          <button
            @click="$router.push('/catalog')"
            class="rounded-lg bg-black px-8 py-4 text-base font-medium text-white transition hover:bg-neutral-800"
          >
            Shop Now
          </button>
        </div>

        <div class="w-full max-w-md self-end">
          <img
            src="/images/header-img.jpg"
            alt="Fashion model"
            class="h-auto w-full rounded-t-3xl object-cover"
          />
        </div>
      </div>
    </section>

    <!-- 2. Желтая полоса логотипов брендов -->
    <section class="mb-16 bg-[#EBD96B] py-8">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6">
        <img
          v-for="brand in brandLogos"
          :key="brand.name"
          :src="brand.src"
          :alt="brand.name"
          class="h-8 object-contain mix-blend-multiply md:h-10"
        />
      </div>
    </section>

    <!-- 3. Слайдер NEW ARRIVALS -->
    <section class="mx-auto mb-20 max-w-6xl px-6">
      <p v-if="loading" class="py-10 text-center text-lg">Загрузка коллекции...</p>
      <p v-else-if="error" class="py-10 text-center text-lg text-red-600">{{ error }}</p>
      <ProductSlider v-else title="NEW ARRIVALS" :items="newArrivals" />
    </section>

    <!-- 4. Баннер распродажи PAYDAY SALE NOW -->
    <section class="mb-20 bg-linear-to-r from-[#F9DF56] to-[#E0C340] pt-12">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 px-6 md:flex-row">
        <div class="w-full max-w-md self-end">
          <img
            src="/images/promo-img.jpg"
            alt="Payday Sale"
            class="h-auto w-full rounded-t-3xl object-cover"
          />
        </div>
        <div class="max-w-md pb-12">
          <h2 class="mb-5 text-4xl leading-tight font-black md:text-5xl">
            <span class="inline-block -rotate-2 bg-white px-3">PAYDAY</span><br />SALE NOW
          </h2>
          <p class="mb-4 text-base font-medium text-neutral-900">
            Spend minimal $100 get 30% off voucher code for your next purchase
          </p>
          <p class="font-bold text-black">1 June - 10 June 2021</p>
          <p class="mb-7 text-sm text-neutral-800">*Terms & Conditions apply</p>
          <button
            @click="$router.push('/catalog')"
            class="rounded-lg bg-black px-8 py-4 text-sm font-semibold tracking-wider text-white transition hover:bg-neutral-800"
          >
            SHOP NOW
          </button>
        </div>
      </div>
    </section>

    <!-- 5. Young's Favourite -->
    <section v-if="!loading && !error" class="mx-auto mb-24 max-w-6xl px-6">
      <h2 class="mb-9 text-3xl font-black tracking-wider">Young's Favourite</h2>
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
        <article
          v-for="item in youngFavourites"
          :key="item._id"
          @click="$router.push('/product/' + item._id)"
          class="group cursor-pointer transition hover:-translate-y-1"
        >
          <div class="relative mb-4 h-96 overflow-hidden rounded-2xl bg-[#FBF5D4]">
            <img
              :src="item.image"
              :alt="item.title"
              class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <button
              @click.stop="favs.toggleFavourite(item)"
              class="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-xs transition hover:scale-110"
            >
              {{ favs.isFavourite(item._id) ? '❤️' : '🤍' }}
            </button>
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
    </section>

    <!-- 6. Скачать приложение -->
    <section class="mx-auto mb-24 max-w-6xl px-6">
      <div class="flex flex-col items-center justify-between gap-12 md:flex-row">
        <div class="max-w-md">
          <h2 class="mb-5 text-3xl leading-snug font-black md:text-4xl">
            DOWNLOAD APP &<br />GET THE VOUCHER!
          </h2>
          <p class="mb-8 text-sm text-neutral-600">
            Get 30% off for first transaction using Rondovision mobile app for now.
          </p>
          <div class="flex gap-4">
            <img src="/images/app-store.png" alt="App Store" class="h-12 cursor-pointer transition hover:opacity-80" />
            <img src="/images/google-play.png" alt="Google Play" class="h-12 cursor-pointer transition hover:opacity-80" />
          </div>
        </div>

        <div class="w-full max-w-xs">
          <img
            src="/images/vouchers-img.png"
            alt="Mobile App Voucher"
            class="h-auto w-full drop-shadow-xl"
          />
        </div>
      </div>
    </section>

    <!-- 7. Желтая форма подписки -->
    <section class="bg-[#E5C643] px-6 py-20 text-center text-white">
      <div class="mx-auto max-w-xl">
        <h2 class="mb-4 text-3xl leading-tight font-black md:text-4xl">
          JOIN SHOPPING COMMUNITY TO GET MONTHLY PROMO
        </h2>
        <p class="mb-7 text-base text-white/90">
          Type your email down below and be young wild generation
        </p>
        <form @submit.prevent="handleSubscribe" class="mx-auto flex max-w-md items-center rounded-lg bg-white p-1.5">
          <input
            v-model="email"
            type="email"
            required
            placeholder="Add your email here"
            class="w-full px-4 py-2 text-sm text-black outline-none"
          />
          <button
            type="submit"
            class="rounded-md bg-black px-6 py-2.5 text-sm font-semibold tracking-wider text-white transition hover:bg-neutral-800"
          >
            SEND
          </button>
        </form>
        <p v-if="subscribeMessage" :class="subscribeError ? 'text-red-900' : 'text-black'" class="mt-3 text-sm font-semibold">
          {{ subscribeMessage }}
        </p>
      </div>
    </section>
  </main>
  <AppFooter />
</template>
