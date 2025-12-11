<!-- <template>
  <div class="h-full">
    <FallingStars :color="isDark ? '#fff' : '#555'" />
    <div class="bg-white h-full items-center justify-center flex">
      <span class="text-4xl font-bold text-black">Hello Nuxt 4</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import FallingStars from "./components/ui/bg-falling-stars/FallingStarsBg.vue";
import { computed } from "vue";
import { useColorMode } from "@vueuse/core";

// 直接在 setup 中调用，而不是在 computed 中
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === "dark");
</script> -->
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

