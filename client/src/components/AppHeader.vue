<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useFavouritesStore } from '@/stores/favourites'

const cart = useCartStore()
const favs = useFavouritesStore()
const router = useRouter()
const currentUser = ref(null)

onMounted(() => {
  const saved = localStorage.getItem('fashion_user')
  if (saved) {
    currentUser.value = JSON.parse(saved)
  }
})

const logout = () => {
  localStorage.removeItem('fashion_user')
  currentUser.value = null
  router.push('/')
}
</script>

<template>
  <header class="bg-white py-6">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6">
      <RouterLink to="/" class="flex items-center gap-2 text-2xl font-black tracking-wide">
        <span class="text-xl">◆</span>
        <span>FASHION</span>
      </RouterLink>

      <nav class="flex items-center gap-6 md:gap-9">
        <RouterLink
          to="/catalog"
          class="hidden text-sm font-medium tracking-wider transition hover:opacity-60 md:inline"
        >
          CATALOGUE
        </RouterLink>
        <RouterLink
          to="/catalog"
          class="hidden text-sm font-medium tracking-wider transition hover:opacity-60 md:inline"
        >
          FASHION
        </RouterLink>
        <RouterLink
          to="/favourites"
          class="hidden text-sm font-medium tracking-wider transition hover:opacity-60 md:inline"
        >
          FAVOURITE ({{ favs.count }})
        </RouterLink>
                <RouterLink
          to="/lifestyle"
          class="hidden text-sm font-medium tracking-wider transition hover:opacity-60 md:inline"
        >
          LIFESTYLE
        </RouterLink>


        <RouterLink
          to="/cart"
          class="relative flex items-center gap-1.5 rounded-md border border-neutral-200 px-3 py-2 text-sm font-bold transition hover:border-black hover:bg-[#EBD96B]"
          title="Корзина"
        >
          <span>🛍️</span>
          <span>{{ cart.totalCount }}</span>
        </RouterLink>

        <div v-if="currentUser" class="flex items-center gap-3">
          <RouterLink
            to="/profile"
            class="rounded-md bg-[#EBD96B] px-3 py-2 text-xs font-black uppercase transition hover:opacity-80"
            title="Перейти в личный кабинет"
          >
            {{ currentUser.name }}
          </RouterLink>
          <button @click="logout" class="text-xs font-bold text-neutral-500 hover:text-black">
            Выйти
          </button>
        </div>


        <RouterLink
          v-else
          to="/auth"
          class="rounded-md bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          SIGN UP
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
