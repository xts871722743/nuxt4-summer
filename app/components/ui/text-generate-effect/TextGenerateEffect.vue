<template>
  <div :class="cn('leading-snug tracking-wide', props.class)">
    <div ref="scope">
      <span
        v-for="(word, idx) in wordsArray"
        :key="word + idx"
        class="inline-block text-white text-2xl md:text-5xl font-bold italic font-sans"
        :style="spanStyle"
      >
        {{ word }}&nbsp;
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type HTMLAttributes, onMounted, ref } from "vue";

import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    words: string;
    filter?: boolean;
    duration?: number;
    delay?: number;
    class?: HTMLAttributes["class"];
  }>(),
  { duration: 0.7, delay: 0, filter: true, class: undefined },
);

const scope = ref(null);
// 检查是否为中文文本，如果是则按字符分割，否则按空格分割
const wordsArray = computed(() => {
  // 检测是否包含中文
  const hasChinese = /[\u4e00-\u9fa5]/.test(props.words);
  if (hasChinese) {
    return props.words.split("");
  }
  return props.words.split(" ");
});

const spanStyle = computed(() => ({
  opacity: 0,
  filter: props.filter ? "blur(10px)" : "none",
  transition: `opacity ${props.duration}s, filter ${props.duration}s`,
}));

onMounted(() => {
  if (scope.value) {
    const spans = (scope.value as HTMLElement).querySelectorAll("span");

    setTimeout(() => {
      spans.forEach((span: HTMLElement, index: number) => {
        setTimeout(() => {
          span.style.opacity = "1";
          span.style.filter = props.filter ? "blur(0px)" : "none";
        }, index * 200);
      });
    }, props.delay);
  }
});
</script>
