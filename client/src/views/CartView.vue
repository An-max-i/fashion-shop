<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const customerName = ref('')
const customerPhone = ref('')
const createdOrderId = ref('')
const errorMessage = ref('')
const submitting = ref(false)

const handleCheckout = async () => {
  if (!cart.items.length) return
  errorMessage.value = ''
  submitting.value = true

  try {
    const { data } = await axios.post('http://localhost:5000/api/orders', {
      customerName: customerName.value,
      customerPhone: customerPhone.value,
      items: cart.items.map((item) => ({
        productId: item._id,
        title: item.title,
        size: item.size,
        price: item.price,
        quantity: item.quantity,
      })),
      totalPrice: cart.totalPrice,
    })

    createdOrderId.value = data.orderId
    cart.clearCart()
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Не удалось оформить заказ'
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  const saved = localStorage.getItem('fashion_user')
  if (saved) {
    const user = JSON.parse(saved)
    customerName.value = user.name
  }
})

</script>

<template>
  <AppHeader />

  <main class="mx-auto min-h-[60vh] max-w-4xl px-6 py-10">
    <h1 class="mb-8 text-3xl font-black tracking-wider">YOUR CART</h1>

    <!-- Уведомление с реальным ID заказа из MongoDB -->
    <div v-if="createdOrderId" class="rounded-3xl bg-[#EBD96B] p-10 text-center">
      <p class="mb-2 text-2xl font-black">Спасибо за заказ!</p>
      <p class="mb-1 text-sm font-semibold text-black">
        Номер заказа: #{{ createdOrderId.slice(-6).toUpperCase() }}
      </p>
      <p class="mb-6 text-sm text-neutral-800">Заказ сохранён в базу данных.</p>
      <RouterLink
        to="/"
        class="inline-block rounded-xl bg-black px-8 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800"
      >
        Вернуться в магазин
      </RouterLink>
    </div>

    <!-- Пустая корзина -->
    <div v-else-if="!cart.items.length" class="rounded-3xl bg-[#F4F6F5] p-12 text-center">
      <p class="mb-4 text-lg font-semibold text-neutral-600">Ваша корзина пока пуста</p>
      <RouterLink
        to="/"
        class="inline-block rounded-xl bg-black px-8 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800"
      >
        Перейти к покупкам
      </RouterLink>
    </div>

    <!-- Список товаров и форма оформления -->
    <div v-else class="space-y-6">
      <div
        v-for="(item, index) in cart.items"
        :key="`${item._id}-${item.size}`"
        class="flex flex-col items-start justify-between gap-4 rounded-2xl border border-neutral-200 p-5 sm:flex-row sm:items-center"
      >
        <div class="flex items-center gap-4">
          <div
            class="flex h-16 w-16 items-center justify-center rounded-xl bg-[#EBD96B] text-xl font-black"
          >
            {{ item.title[0] }}
          </div>
          <div>
            <h3 class="text-lg font-bold">{{ item.title }}</h3>
            <p class="text-xs font-semibold text-neutral-500 uppercase">
              Размер: <span class="text-black">{{ item.size }}</span> • ${{ item.price }} за шт.
            </p>
          </div>
        </div>

        <div class="flex w-full items-center justify-between gap-6 sm:w-auto">
          <div class="flex items-center gap-3 rounded-lg bg-[#F4F6F5] px-3 py-1.5">
            <button
              @click="item.quantity > 1 ? item.quantity-- : cart.removeItem(index)"
              class="font-bold text-neutral-600 hover:text-black"
            >
              −
            </button>
            <span class="min-w-5 text-center text-sm font-bold">{{ item.quantity }}</span>
            <button @click="item.quantity++" class="font-bold text-neutral-600 hover:text-black">
              +
            </button>
          </div>

          <p class="text-lg font-black">${{ item.price * item.quantity }}</p>

          <button
            @click="cart.removeItem(index)"
            class="text-xs font-bold text-red-600 hover:underline"
          >
            Удалить
          </button>
        </div>
      </div>

      <!-- Форма оформления заказа -->
      <form @submit.prevent="handleCheckout" class="rounded-3xl bg-[#F4F6F5] p-8">
        <h2 class="mb-4 text-lg font-black uppercase">Данные для доставки</h2>
        <div class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            v-model="customerName"
            type="text"
            required
            placeholder="Ваше имя"
            class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
          />
          <input
            v-model="customerPhone"
            type="tel"
            required
            placeholder="Телефон (+7...)"
            class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
          />
        </div>

        <p v-if="errorMessage" class="mb-4 text-sm font-semibold text-red-600">
          {{ errorMessage }}
        </p>

        <div class="flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p class="text-xs font-bold tracking-wider text-neutral-500 uppercase">
              Итого к оплате:
            </p>
            <p class="text-3xl font-black">${{ cart.totalPrice }}</p>
          </div>
          <button
            type="submit"
            :disabled="submitting"
            class="w-full rounded-xl bg-black px-10 py-4 text-sm font-semibold tracking-wider text-white transition hover:bg-neutral-800 disabled:opacity-50 sm:w-auto"
          >
            {{ submitting ? 'ОФОРМЛЯЕМ...' : 'ОФОРМИТЬ ЗАКАЗ' }}
          </button>
        </div>
      </form>
    </div>
  </main>

  <AppFooter />
</template>
