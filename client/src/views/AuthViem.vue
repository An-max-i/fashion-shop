<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const router = useRouter()
const isLogin = ref(false)
const name = ref('')
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)

const switchTab = (loginMode) => {
  isLogin.value = loginMode
  errorMessage.value = ''
}

const handleSubmit = async () => {
  errorMessage.value = ''
  loading.value = true

  try {
    const url = isLogin.value
      ? 'http://localhost:5000/api/login'
      : 'http://localhost:5000/api/register'

    const payload = isLogin.value
      ? { email: email.value, password: password.value }
      : { name: name.value, email: email.value, password: password.value }

    const { data } = await axios.post(url, payload)
    localStorage.setItem('fashion_user', JSON.stringify(data.user))
    router.push('/')
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Ошибка авторизации'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AppHeader />

  <main class="mx-auto flex min-h-[65vh] max-w-md flex-col justify-center px-6 py-12">
    <div class="rounded-3xl bg-[#F4F6F5] p-8 shadow-xs">
      <div class="mb-6 flex gap-2 rounded-xl bg-white p-1">
        <button
          type="button"
          @click="switchTab(false)"
          :class="!isLogin ? 'bg-black text-white' : 'text-neutral-600'"
          class="w-1/2 rounded-lg py-2.5 text-xs font-bold tracking-wider uppercase transition"
        >
          Sign Up
        </button>
        <button
          type="button"
          @click="switchTab(true)"
          :class="isLogin ? 'bg-black text-white' : 'text-neutral-600'"
          class="w-1/2 rounded-lg py-2.5 text-xs font-bold tracking-wider uppercase transition"
        >
          Log In
        </button>
      </div>

      <h1 class="mb-6 text-2xl font-black tracking-tight">
        {{ isLogin ? 'Вход в аккаунт' : 'Создать аккаунт' }}
      </h1>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <input
          v-if="!isLogin"
          v-model="name"
          type="text"
          required
          placeholder="Ваше имя"
          class="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
        />
        <input
          v-model="email"
          type="email"
          required
          placeholder="Email"
          class="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
        />
        <input
          v-model="password"
          type="password"
          required
          placeholder="Пароль"
          class="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
        />

        <p v-if="errorMessage" class="text-xs font-semibold text-red-600">
          {{ errorMessage }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-xl bg-black py-3.5 text-sm font-semibold tracking-wider text-white transition hover:bg-neutral-800 disabled:opacity-50"
        >
          {{ loading ? 'ПОДОЖДИТЕ...' : isLogin ? 'ВОЙТИ' : 'ЗАРЕГИСТРИРОВАТЬСЯ' }}
        </button>
      </form>
    </div>
  </main>

  <AppFooter />
</template>

