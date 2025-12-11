<template>
  <div class="bg-slate-100 w-full h-full relative text-primary-content p-4">
    <!-- <div class="relative w-full h-full">
      <FallingStars :color="isDark ? '#fff' : '#555'" />
    </div> -->
    <!-- <RoadToGod /> -->
  </div>
</template>

<script setup lang="ts">
  import FallingStars from "../../components/ui/bg-falling-stars/FallingStarsBg.vue";
  import { useColorMode } from "@vueuse/core";
  import { computed, toRefs } from "vue";
  import { CardContainer, CardBody, CardItem } from "../../components/ui/card-3d";
  import RoadToGod from "../../components/guimi/roadtogod/index.vue";
  

  // 直接在 setup 中调用，而不是在 computed 中
  const colorMode = useColorMode()
  const isDark = computed(() => colorMode.value === "dark");
</script>