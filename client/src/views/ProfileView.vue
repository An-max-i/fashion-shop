<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useFavouritesStore } from '@/stores/favourites'

const router = useRouter()
const favs = useFavouritesStore()

const user = ref(null)
const orders = ref([])
const loading = ref(true)

// Фильтруем заказы, оформленные на имя текущего пользователя
const userOrders = computed(() => {
  if (!user.value) return []
  return orders.value.filter(
    (order) => order.customerName.trim().toLowerCase() === user.value.name.trim().toLowerCase()
  )
})

const handleLogout = () => {
  localStorage.removeItem('fashion_user')
  router.push('/')
}

onMounted(async () => {
  const saved = localStorage.getItem('fashion_user')
  if (!saved) {
    router.push('/auth')
    return
  }

  user.value = JSON.parse(saved)

  try {
    const { data } = await axios.get('http://localhost:5000/api/orders')
    orders.value = data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AppHeader />

  <main v-if="user" class="mx-auto min-h-[65vh] max-w-5xl px-6 py-10">
    <!-- Карточка профиля -->
    <div class="mb-10 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#F4F6F5] p-8 sm:flex-row sm:items-center">
      <div class="flex items-center gap-5">
        <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EBD96B] text-2xl font-black">
          {{ user.name[0].toUpperCase() }}
        </div>
        <div>
          <span class="text-xs font-bold tracking-widest text-neutral-400 uppercase">Личный кабинет</span>
          <h1 class="text-3xl font-black">{{ user.name }}</h1>
          <p class="text-sm text-neutral-600">{{ user.email }}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-3">
        <RouterLink
          to="/favourites"
          class="rounded-xl bg-white px-5 py-3 text-xs font-bold tracking-wider uppercase shadow-xs transition hover:bg-[#EBD96B]"
        >
          ❤️ Избранное ({{ favs.count }})
        </RouterLink>
        <button
          @click="handleLogout"
          class="rounded-xl bg-black px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-neutral-800"
        >
          Выйти
        </button>
      </div>
    </div>

    <!-- История заказов покупателя -->
    <h2 class="mb-6 text-2xl font-black tracking-wider">МОИ ЗАКАЗЫ ({{ userOrders.length }})</h2>

    <p v-if="loading" class="py-10 text-center text-neutral-500">Загрузка истории покупок...</p>

    <div v-else-if="!userOrders.length" class="rounded-3xl bg-[#F4F6F5] p-12 text-center">
      <p class="mb-4 text-base font-semibold text-neutral-600">
        У вас пока нет оформленных заказов на имя «{{ user.name }}»
      </p>
      <RouterLink
        to="/catalog"
        class="inline-block rounded-xl bg-black px-8 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800"
      >
        Перейти в каталог
      </RouterLink>
    </div>

    <div v-else class="space-y-5">
      <div
        v-for="order in userOrders"
        :key="order._id"
        class="rounded-2xl border border-neutral-200 p-6"
      >
        <div class="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-4">
          <div>
            <span class="text-xs font-bold text-neutral-400">
              ЗАКАЗ #{{ order._id.slice(-6).toUpperCase() }}
            </span>
            <p class="text-sm font-semibold text-neutral-600">Телефон: {{ order.customerPhone }}</p>
          </div>

          <span
            :class="
              order.status === 'completed'
                ? 'bg-green-100 text-green-800'
                : 'bg-[#EBD96B] text-black'
            "
            class="rounded-full px-3.5 py-1 text-xs font-bold uppercase"
          >
            {{ order.status === 'completed' ? 'Выполнен' : 'В обработке' }}
          </span>
        </div>

        <ul class="mb-4 space-y-1.5 text-sm text-neutral-700">
          <li v-for="(item, idx) in order.items" :key="idx">
            • {{ item.title }} (размер <strong>{{ item.size }}</strong>) — {{ item.quantity }} шт. × ${{ item.price }}
          </li>
        </ul>

        <p class="text-right text-lg font-black">Сумма заказа: ${{ order.totalPrice }}</p>
      </div>
    </div>
  </main>

  <AppFooter />
</template>
