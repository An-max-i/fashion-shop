import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useFavouritesStore = defineStore('favourites', () => {
  const saved = localStorage.getItem('fashion_favourites')
  const items = ref(saved ? JSON.parse(saved) : [])

  const count = computed(() => items.value.length)

  const isFavourite = (productId) => {
    return items.value.some((item) => item._id === productId)
  }

  const toggleFavourite = (product) => {
    const index = items.value.findIndex((item) => item._id === product._id)
    if (index !== -1) {
      items.value.splice(index, 1)
    } else {
      items.value.push(product)
    }
    localStorage.setItem('fashion_favourites', JSON.stringify(items.value))
  }

  return { items, count, isFavourite, toggleFavourite }
})
