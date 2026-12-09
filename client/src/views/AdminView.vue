<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const activeTab = ref('products')
const products = ref([])
const orders = ref([])
const subscribers = ref([])
const loading = ref(true)

const availableImages = [
  { label: 'Фото 01 (Худи / Оранжевый)', value: '/images/01.jpg' },
  { label: 'Фото 02 (Куртка / Лавандовый)', value: '/images/02.jpg' },
  { label: 'Фото 03 (Футболка / Белый)', value: '/images/03.jpg' },
  { label: 'Trending Look 01', value: '/images/favorite 01.jpg' },
  { label: 'Trending Look 02', value: '/images/favourite 02.jpg' },
]

const newProduct = ref({
  title: '',
  price: '',
  category: 'hoodies',
  tag: 'new_arrival',
  image: '/images/01.jpg',
})

const loadData = async () => {
  loading.value = true
  try {
    const [prodRes, ordRes, subRes] = await Promise.all([
      axios.get('http://localhost:5000/api/products'),
      axios.get('http://localhost:5000/api/orders'),
      axios.get('http://localhost:5000/api/subscribers'),
    ])
    products.value = prodRes.data
    orders.value = ordRes.data
    subscribers.value = subRes.data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

const handleAddProduct = async () => {
  try {
    const { data } = await axios.post('http://localhost:5000/api/products', newProduct.value)
    products.value.push(data)
    newProduct.value = {
      title: '',
      price: '',
      category: 'hoodies',
      tag: 'new_arrival',
      image: '/images/01.jpg',
    }
  } catch (err) {
    alert(err.response?.data?.message || 'Ошибка при добавлении товара')
  }
}

const handleDeleteProduct = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/products/${id}`)
    products.value = products.value.filter((p) => p._id !== id)
  } catch (err) {
    alert('Не удалось удалить товар')
  }
}

const handleDeleteOrder = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/orders/${id}`)
    orders.value = orders.value.filter((o) => o._id !== id)
  } catch (err) {
    alert('Не удалось удалить заказ')
  }
}


const markOrderCompleted = async (order) => {
  try {
    const { data } = await axios.patch(`http://localhost:5000/api/orders/${order._id}`, {
      status: 'completed',
    })
    order.status = data.status
  } catch (err) {
    alert('Ошибка обновления статуса')
  }
}

const handleDeleteSubscriber = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/subscribers/${id}`)
    subscribers.value = subscribers.value.filter((s) => s._id !== id)
  } catch (err) {
    alert('Не удалось удалить подписчика')
  }
}


onMounted(loadData)
</script>

<template>
  <AppHeader />

  <main class="mx-auto min-h-[65vh] max-w-6xl px-6 py-10">
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-3xl font-black tracking-wider">ADMIN PANEL</h1>

      <div class="flex flex-wrap gap-3">
        <button
          @click="activeTab = 'products'"
          :class="activeTab === 'products' ? 'bg-black text-white' : 'bg-[#F4F6F5] text-black'"
          class="rounded-xl px-5 py-2.5 text-sm font-bold transition"
        >
          Товары ({{ products.length }})
        </button>
        <button
          @click="activeTab = 'orders'"
          :class="activeTab === 'orders' ? 'bg-black text-white' : 'bg-[#F4F6F5] text-black'"
          class="rounded-xl px-5 py-2.5 text-sm font-bold transition"
        >
          Заказы ({{ orders.length }})
        </button>
        <button
          @click="activeTab = 'subscribers'"
          :class="activeTab === 'subscribers' ? 'bg-black text-white' : 'bg-[#F4F6F5] text-black'"
          class="rounded-xl px-5 py-2.5 text-sm font-bold transition"
        >
          Подписчики ({{ subscribers.length }})
        </button>
      </div>
    </div>

    <p v-if="loading" class="py-16 text-center text-lg">Загрузка данных...</p>

    <!-- ВКЛАДКА 1: УПРАВЛЕНИЕ ТОВАРАМИ -->
    <div v-else-if="activeTab === 'products'" class="space-y-10">
      <form @submit.prevent="handleAddProduct" class="rounded-3xl bg-[#F4F6F5] p-8">
        <h2 class="mb-5 text-lg font-black uppercase">Добавить новый товар</h2>

        <div class="flex flex-col gap-6 md:flex-row md:items-center">
          <!-- Предпросмотр выбранной фотографии -->
          <div class="h-32 w-24 shrink-0 overflow-hidden rounded-2xl bg-white shadow-xs">
            <img :src="newProduct.image" alt="Preview" class="h-full w-full object-cover" />
          </div>

          <div class="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input
              v-model="newProduct.title"
              type="text"
              required
              placeholder="Название товара"
              class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
            />
            <input
              v-model="newProduct.price"
              type="number"
              required
              placeholder="Цена ($)"
              class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
            />
            <select
              v-model="newProduct.image"
              class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
            >
              <option v-for="img in availableImages" :key="img.value" :value="img.value">
                {{ img.label }}
              </option>
            </select>
            <select
              v-model="newProduct.category"
              class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
            >
              <option value="hoodies">Hoodies</option>
              <option value="coats">Coats & Parkas</option>
              <option value="tees">Tees & T-Shirts</option>
              <option value="trending">Trending</option>
              <option value="budget">Under $40</option>
            </select>
            <select
              v-model="newProduct.tag"
              class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
            >
              <option value="new_arrival">Секция: New Arrivals</option>
              <option value="young_favourite">Секция: Young's Favourite</option>
              <option value="regular">Только в каталоге</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          class="mt-6 rounded-xl bg-black px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
        >
          + Добавить в базу
        </button>
      </form>

      <div class="space-y-3">
        <div
          v-for="item in products"
          :key="item._id"
          class="flex items-center justify-between gap-4 rounded-2xl border border-neutral-200 p-4"
        >
          <div class="flex items-center gap-4">
            <img
              :src="item.image || '/images/01.jpg'"
              :alt="item.title"
              class="h-14 w-14 rounded-xl object-cover"
            />
            <div>
              <h3 class="font-bold">{{ item.title }}</h3>
              <p class="text-xs text-neutral-500 uppercase">
                Категория: {{ item.category }} • Блок: {{ item.tag }} •
                <span class="font-bold text-black">${{ item.price }}</span>
              </p>
            </div>
          </div>
          <button
            @click="handleDeleteProduct(item._id)"
            class="rounded-lg bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>

    <!-- ВКЛАДКА 2: ЗАКАЗЫ ПОКУПАТЕЛЕЙ -->
    <div v-else-if="activeTab === 'orders'" class="space-y-5">
      <div v-if="!orders.length" class="rounded-3xl bg-[#F4F6F5] p-12 text-center text-neutral-500">
        Заказов пока нет
      </div>

      <div
        v-for="order in orders"
        :key="order._id"
        class="rounded-2xl border border-neutral-200 p-6"
      >
        <div class="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-4">
          <div>
            <span class="text-xs font-bold text-neutral-400">
              ЗАКАЗ #{{ order._id.slice(-6).toUpperCase() }}
            </span>
            <h3 class="text-lg font-black">{{ order.customerName }} • {{ order.customerPhone }}</h3>
          </div>

          <div class="flex items-center gap-4">
           
            <button
              v-if="order.status !== 'completed'"
              @click="markOrderCompleted(order)"
              class="rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
            >
              Отметить выполненным
            </button>

                      <div class="flex items-center gap-3">
            <span
              :class="
                order.status === 'completed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-[#EBD96B] text-black'
              "
              class="rounded-full px-3.5 py-1 text-xs font-bold uppercase"
            >
              {{ order.status === 'completed' ? 'Выполнен' : 'Новый' }}
            </span>
            <button
              v-if="order.status !== 'completed'"
              @click="markOrderCompleted(order)"
              class="rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
            >
              Отметить выполненным
            </button>
            <button
              @click="handleDeleteOrder(order._id)"
              class="rounded-lg bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
            >
              Удалить
            </button>
          </div>


          </div>
        </div>

        <ul class="mb-4 space-y-1 text-sm text-neutral-700">
          <li v-for="(item, idx) in order.items" :key="idx">
            • {{ item.title }} (размер <strong>{{ item.size }}</strong>) — {{ item.quantity }} шт. × ${{ item.price }}
          </li>
        </ul>

        <p class="text-right text-lg font-black">Итого: ${{ order.totalPrice }}</p>
      </div>
    </div>

    <!-- ВКЛАДКА 3: ПОДПИСЧИКИ -->
        <div
        v-for="sub in subscribers"
        :key="sub._id"
        class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 px-6 py-4"
      >
        <div>
          <span class="font-bold text-black">{{ sub.email }}</span>
          <span class="ml-3 text-xs font-semibold text-neutral-400">
            {{ new Date(sub.createdAt).toLocaleDateString('ru-RU') }}
          </span>
        </div>

        <button
          @click="handleDeleteSubscriber(sub._id)"
          class="rounded-lg bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
        >
          Удалить
        </button>
      </div>

  </main>

  <AppFooter />
</template>
