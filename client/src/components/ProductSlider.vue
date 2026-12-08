<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFavouritesStore } from '@/stores/favourites'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, default: () => [] },
  bgCard: { type: String, default: 'bg-[#F4F6F5]' },
})

const router = useRouter()
const favs = useFavouritesStore()
const currentIndex = ref(0)

// Показываем 3 карточки за раз, закольцованно по кругу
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

    <!-- Сетка из 3 активных карточек -->
    <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
      <article
        v-for="item in visibleItems"
        :key="item._id"
        @click="router.push('/product/' + item._id)"
        class="group cursor-pointer transition duration-200 hover:-translate-y-1"
      >
        <div
          :class="bgCard"
          class="mb-4 flex h-96 flex-col justify-between rounded-2xl p-6 transition group-hover:bg-[#EBD96B]/40"
        >
          <div class="flex items-center justify-between">
            <span class="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase shadow-xs">
              {{ item.category }}
            </span>
            <button
              @click.stop="favs.toggleFavourite(item)"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-base shadow-xs transition hover:scale-110"
              title="В избранное"
            >
              {{ favs.isFavourite(item._id) ? '❤️' : '🤍' }}
            </button>
          </div>

          <div class="my-auto text-center">
            <div
              class="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EBD96B] text-2xl font-black"
            >
              {{ item.title[0] }}
            </div>
            <p class="text-xs font-bold tracking-widest text-neutral-500 uppercase">
              {{ item.category }} collection
            </p>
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
  </div>
</template>

