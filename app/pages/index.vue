<template>
  <div class="relative w-full h-full overflow-hidden bg-black/[0.96]">
    <Title>欢迎来到白玉京</Title>
    <Spline
      :scene="sceneUrl"
      :onLoad="loaded"
      class="mt-24 size-full"
    />
    <div v-if="isLoaded" class="z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <ClientOnly>
        <div class="text-white flex items-center justify-center max-lg:w-full min-md:flex-1">
          <TextGenerateEffect
            words="欢迎来到白玉京"
          />
        </div>
      </ClientOnly>
      <div class="flex mt-4 min-h-10 items-center justify-center">
        <ShimmerButton
          class="shadow-2xl"
          shimmer-size="2px"
          @click="handleClick"
        >
          <span class="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white lg:text-lg dark:from-white dark:to-slate-900/10">
            点击进入
          </span>
        </ShimmerButton>
      </div>
    </div>
  </div>
</template>



<script setup lang="ts">
  import Spline from '../components/ui/spline/Spline.vue'
  import { useRouter } from 'vue-router'
  const router = useRouter()
  function handleClick() {
    navigateTo({
      path: '/home',
      query: {
      }
    })
  }
  import TextGenerateEffect from '../components/ui/text-generate-effect/TextGenerateEffect.vue'
  const sceneUrl = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";
  definePageMeta({
    layout: false
  })
  useHead({
    title: '夏天的小窝'
  })
  // 场景加载完成后，设置isLoaded为true
  const isLoaded = ref(false);
  // 场景加载完成后，显示文本生成效果
  function loaded() {
    console.log('场景加载完成');
    setTimeout(() => {
      isLoaded.value = true;
    }, 1000);
  }
</script>