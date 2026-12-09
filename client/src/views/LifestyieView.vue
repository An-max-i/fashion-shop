<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import axios from 'axios'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const lookbooks = ref([])
const loading = ref(true)

const styleTips = [
  {
    num: '01',
    title: 'Правило трёх цветов',
    text: 'Выбирайте один акцентный цвет (например, горчичный или лавандовый) и дополняйте его двумя нейтральными — белым, чёрным или бежевым.',
  },
  {
    num: '02',
    title: 'Игра с фактурами',
    text: 'Комбинируйте плотный деним с мягким трикотажем или хлопком — даже монохромный образ сразу выглядит глубже и дороже.',
  },
  {
    num: '03',
    title: 'Правильный уход',
    text: 'Стирайте вещи с принтами и плотный хлопок при 30°C наизнанку — так ткань надолго сохранит форму и насыщенность цвета.',
  },
]

const handleImgError = (e) => {
  e.target.src = '/images/01.jpg'
}

onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:5000/api/articles')
    lookbooks.value = data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>


<template>
  <AppHeader />

  <main class="mx-auto min-h-[65vh] max-w-6xl px-6 py-10">
    <!-- Главный редакционный баннер раздела -->
    <section class="mb-16 rounded-[36px] bg-[#F4F6F5] p-8 md:p-14">
      <div class="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <span class="mb-4 inline-block rounded-full bg-[#EBD96B] px-4 py-1.5 text-xs font-black tracking-widest uppercase">
            FASHION JOURNAL
          </span>
          <h1 class="mb-5 text-4xl leading-tight font-black tracking-tight md:text-5xl">
            LIFESTYLE &<br />
            <span class="inline-block -rotate-1 bg-[#EBD96B] px-3">STYLE GUIDE</span>
          </h1>
          <p class="mb-7 text-base leading-relaxed text-neutral-700">
            Вдохновение, готовые капсулы, тренды уличной моды и советы стилистов о том, как собирать яркие образы на каждый день.
          </p>
          <RouterLink
            to="/catalog"
            class="inline-block rounded-xl bg-black px-8 py-4 text-sm font-semibold tracking-wider text-white transition hover:bg-neutral-800"
          >
            СМОТРЕТЬ КОЛЛЕКЦИЮ
          </RouterLink>
        </div>

        <div class="relative h-80 overflow-hidden rounded-3xl shadow-md md:h-96">
          <img
            src="/images/favorite 01.jpg"
            alt="Lifestyle Lookbook"
            class="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>

    <!-- Подборка статей / Лукбуков -->
    <section class="mb-20">
      <h2 class="mb-9 text-3xl font-black tracking-wider">LATEST LOOKBOOKS</h2>

      <div class="grid grid-cols-1 gap-10 md:grid-cols-3">
        <article
          v-for="post in lookbooks"
          :key="post._id"
          class="flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-md"
        >
          <div>
            <div class="relative h-72 overflow-hidden bg-[#F4F6F5]">
              <img
                :src="post.image"
                :alt="post.title"
                @error="handleImgError"
                class="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
              <span class="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase backdrop-blur-xs">
                {{ post.tag }}
              </span>
            </div>

            <div class="p-6">
              <span class="mb-2 block text-xs font-semibold text-neutral-400">{{ post.readTime }}</span>
              <h3 class="mb-3 text-xl leading-snug font-black text-black">
                {{ post.title }}
              </h3>
              <p class="text-sm leading-relaxed text-neutral-600">
                {{ post.description }}
              </p>
            </div>
          </div>

          <div class="px-6 pb-6">
            <RouterLink
              :to="post.catalog"
              class="inline-flex items-center gap-2 text-xs font-black tracking-wider text-black uppercase hover:underline"
            >
              <span>Подобрать вещи из образа</span>
              <span>→</span>
            </RouterLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Жёлтый блок советов стилиста -->
    <section class="rounded-[36px] bg-[#EBD96B] p-8 md:p-14">
      <h2 class="mb-8 text-3xl font-black tracking-wider text-black">3 ПРАВИЛА СТИЛЯ</h2>
      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div
          v-for="tip in styleTips"
          :key="tip.num"
          class="rounded-2xl bg-white/80 p-6 backdrop-blur-xs"
        >
          <span class="mb-3 inline-block rounded-lg bg-black px-3 py-1 text-xs font-black text-[#EBD96B]">
            {{ tip.num }}
          </span>
          <h3 class="mb-2 text-lg font-black text-black">{{ tip.title }}</h3>
          <p class="text-sm leading-relaxed text-neutral-700">{{ tip.text }}</p>
        </div>
      </div>
    </section>
  </main>

  <AppFooter />
</template>
