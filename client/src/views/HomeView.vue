<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import ProductSlider from '@/components/ProductSlider.vue'

const products = ref([])
const loading = ref(true)
const error = ref(null)
const email = ref('')
const subscribeMessage = ref('')
const subscribeError = ref(false)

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
    <section class="mx-auto mb-12 max-w-6xl px-6">
      <div
        class="flex flex-col items-center justify-between gap-10 rounded-[36px] bg-[#F4F6F5] px-8 py-12 md:flex-row md:px-16"
      >
        <div class="max-w-md">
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
            class="rounded-lg bg-black px-8 py-4 text-base font-medium text-white hover:bg-neutral-800"
          >
            Shop Now
          </button>
        </div>

        <div
          class="flex h-80 w-full max-w-sm flex-col justify-between rounded-3xl bg-[#EBD96B] p-8 shadow-md md:h-96"
        >
          <span class="text-xs font-black tracking-widest uppercase">Season 2026</span>
          <div class="text-center">
            <div
              class="mx-auto mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-black text-3xl text-[#EBD96B]"
            >
              ✦
            </div>
            <p class="text-xl font-black tracking-wide">STREETWEAR</p>
            <p class="text-xs font-medium text-neutral-800">Limited Edition Drop</p>
          </div>
          <div class="flex justify-between text-xs font-bold">
            <span>NEW LOOK</span>
            <span>→</span>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-16 bg-[#EBD96B] py-7">
      <div
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 text-xl font-black tracking-widest md:text-2xl"
      >
        <span>H&M</span><span>OBEY</span><span>SHOPIFY</span><span>LACOSTE</span><span>LEVI'S</span
        ><span>AMAZON</span>
      </div>
    </section>

    <section class="mx-auto mb-20 max-w-6xl px-6">
      <p v-if="loading" class="py-10 text-center text-lg">Загрузка коллекции...</p>
      <p v-else-if="error" class="py-10 text-center text-lg text-red-600">{{ error }}</p>
      <ProductSlider v-else title="NEW ARRIVALS" :items="newArrivals" />
    </section>

    <section class="mb-20 bg-linear-to-r from-[#F9DF56] to-[#E0C340] py-16">
      <div
        class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 px-6 md:flex-row"
      >
        <div
          class="flex h-80 w-full max-w-sm flex-col items-center justify-center rounded-3xl bg-white/40 p-8 text-center shadow-md"
        >
          <span class="mb-2 rounded-full bg-black px-4 py-1 text-xs font-bold text-[#EBD96B]"
            >PROMO CODE</span
          >
          <p class="text-6xl font-black text-black">-30%</p>
          <p class="mt-2 text-sm font-bold tracking-widest uppercase">Special Offer</p>
        </div>
        <div class="max-w-md">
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
            class="rounded-lg bg-black px-8 py-4 text-sm font-semibold tracking-wider text-white hover:bg-neutral-800"
          >
            SHOP NOW
          </button>
        </div>
      </div>
    </section>

    <section v-if="!loading && !error" class="mx-auto mb-24 max-w-6xl px-6">
      <h2 class="mb-9 text-3xl font-black tracking-wider">Young's Favourite</h2>
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
        <article
          v-for="item in youngFavourites"
          :key="item._id"
          @click="$router.push('/product/' + item._id)"
          class="group cursor-pointer transition hover:-translate-y-1"
        >
          <div
            class="mb-4 flex h-80 flex-col justify-between rounded-2xl bg-[#FBF5D4] p-6 transition group-hover:bg-[#EBD96B]/50"
          >
            <span class="w-fit rounded-full bg-white px-3 py-1 text-xs font-bold uppercase">{{
              item.category
            }}</span>
            <div class="my-auto text-center">
              <p class="text-2xl font-black tracking-wide uppercase">{{ item.title }}</p>
              <p class="mt-1 text-xs font-semibold text-neutral-600">BESTSELLER CHOICE</p>
            </div>
            <span class="text-right text-xs font-bold text-black">${{ item.price }}</span>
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
            <button class="rounded-lg bg-black px-5 py-3 text-xs font-semibold text-white">
              App Store
            </button>
            <button class="rounded-lg bg-black px-5 py-3 text-xs font-semibold text-white">
              Google Play
            </button>
          </div>
        </div>
        <div
          class="flex h-96 w-60 flex-col justify-between rounded-[36px] border-8 border-neutral-900 bg-[#F4F6F5] p-5 shadow-xl"
        >
          <div class="text-xs font-black tracking-wider">◆ FASHION APP</div>
          <div class="rounded-2xl bg-[#EBD96B] p-4 text-center">
            <p class="text-xs font-bold">FIRST ORDER</p>
            <p class="text-2xl font-black">30% OFF</p>
          </div>
          <div class="rounded-xl bg-black py-2.5 text-center text-xs font-semibold text-white">
            Get Voucher
          </div>
        </div>
      </div>
    </section>

    <section class="bg-[#E5C643] px-6 py-20 text-center text-white">
      <div class="mx-auto max-w-xl">
        <h2 class="mb-4 text-3xl leading-tight font-black md:text-4xl">
          JOIN SHOPPING COMMUNITY TO GET MONTHLY PROMO
        </h2>
        <p class="mb-7 text-base text-white/90">
          Type your email down below and be young wild generation
        </p>
        <form
          @submit.prevent="handleSubscribe"
          class="mx-auto flex max-w-md items-center rounded-lg bg-white p-1.5"
        >
          <input
            v-model="email"
            type="email"
            required
            placeholder="Add your email here"
            class="w-full px-4 py-2 text-sm text-black outline-none"
          />
          <button
            type="submit"
            class="rounded-md bg-black px-6 py-2.5 text-sm font-semibold tracking-wider text-white hover:bg-neutral-800"
          >
            SEND
          </button>
        </form>
        <p
          v-if="subscribeMessage"
          :class="subscribeError ? 'text-red-900' : 'text-black'"
          class="mt-3 text-sm font-semibold"
        >
          {{ subscribeMessage }}
        </p>
      </div>
    </section>
  </main>
  <AppFooter />
</template>
