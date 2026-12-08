<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="bg-black py-16 text-neutral-400">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-4">
      <div>
        <div class="mb-4 text-2xl font-black tracking-wider text-white">FASHION</div>
        <p class="mb-6 text-sm leading-relaxed">
          Complete your style with awesome clothes from us.
        </p>
        <div class="flex gap-3">
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EBD96B] font-bold text-black"
            >f</span
          >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EBD96B] font-bold text-black"
            >in</span
          >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EBD96B] font-bold text-black"
            >tw</span
          >
        </div>
      </div>

      <div class="flex flex-col gap-3 text-sm">
        <span class="font-semibold text-white">Company</span>
        <a href="#" class="hover:text-white">About</a>
        <a href="#" class="hover:text-white">Contact us</a>
        <a href="#" class="hover:text-white">Support</a>
        <RouterLink to="/admin" class="font-semibold text-[#EBD96B] hover:underline">
          Admin Panel
        </RouterLink>
      </div>

      <div class="flex flex-col gap-3 text-sm">
        <span class="font-semibold text-white">Quick Link</span>
        <a href="#" class="hover:text-white">Share Location</a>
        <a href="#" class="hover:text-white">Orders Tracking</a>
        <a href="#" class="hover:text-white">Size Guide</a>
        <a href="#" class="hover:text-white">FAQs</a>
      </div>

      <div class="flex flex-col gap-3 text-sm">
        <span class="font-semibold text-white">Legal</span>
        <a href="#" class="hover:text-white">Terms & conditions</a>
        <a href="#" class="hover:text-white">Privacy Policy</a>
      </div>
    </div>
  </footer>
</template>
