<template>
  <div class="flex flex-col h-screen">
    <AppHeader />
    <main class="flex grow" style="margin-top: 64px;min-height: calc(100vh - 64px);">
      <AppSidebar />
      <slot />
    </main>
    <!-- <AppFooter /> -->
  </div>
</template>

<script setup lang="ts">
import AppHeader from '../components/common/AppHeader.vue'
import AppSidebar from '../components/common/AppSidebar.vue'
import AppFooter from '../components/common/AppFooter.vue'
</script>

