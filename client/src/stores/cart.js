import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )

  const addItem = (product, size) => {
    const existing = items.value.find((i) => i._id === product._id && i.size === size)
    if (existing) {
      existing.quantity += 1
    } else {
      items.value.push({
        _id: product._id,
        title: product.title,
        price: product.price,
        category: product.category,
        size,
        quantity: 1,
      })
    }
  }

  const removeItem = (index) => {
    items.value.splice(index, 1)
  }

  const clearCart = () => {
    items.value = []
  }

  return { items, totalCount, totalPrice, addItem, removeItem, clearCart }
})
