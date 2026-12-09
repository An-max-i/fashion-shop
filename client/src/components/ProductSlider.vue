<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFavouritesStore } from '@/stores/favourites'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, default: () => [] },
})

const router = useRouter()
const favs = useFavouritesStore()
const currentIndex = ref(0)

const visibleItems = computed(() => {
  const total = props.items.length
  if (total === 0) return []
  if (total <= 3) return props.items

  const result = []
  for (let i = 0; i < 3; i++) {
    result.push(props.items[(currentIndex.value + i) % total])
  }
  return result
})

const prevSlide = () => {
  const total = props.items.length
  if (total === 0) return
  currentIndex.value = (currentIndex.value - 1 + total) % total
}

const nextSlide = () => {
  const total = props.items.length
  if (total === 0) return
  currentIndex.value = (currentIndex.value + 1) % total
}

const handleImgError = (e) => {
  e.target.src = '/images/01.jpg'
}
</script>

<template>
  <div class="mb-20">
    <div class="mb-9 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <h2 class="text-3xl font-black tracking-wider">{{ title }}</h2>
        <span
          v-if="items.length"
          class="rounded-full bg-[#F4F6F5] px-3 py-1 text-xs font-bold text-neutral-600"
        >
          {{ currentIndex + 1 }} / {{ items.length }}
        </span>
      </div>

      <div class="flex items-center gap-3">
        <button
          @click="prevSlide"
          class="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-lg font-bold transition active:scale-95 hover:border-black hover:bg-[#EBD96B]"
        >
          ←
        </button>
        <button
          @click="nextSlide"
          class="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-lg font-bold transition active:scale-95 hover:border-black hover:bg-[#EBD96B]"
        >
          →
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
      <article
        v-for="item in visibleItems"
        :key="item._id"
        @click="router.push('/product/' + item._id)"
        class="group cursor-pointer transition duration-200 hover:-translate-y-1"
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
  </div>
</template>
