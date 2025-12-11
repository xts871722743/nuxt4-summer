<template>
  <div class="relative h-full w-full overflow-clip flex flex-col items-center justify-center gap-4">
    <Title>登录</Title>
    <StarsBackground
      :factor="0.05"
      :speed="50"
      star-color="#fff"
    />
    <form class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <fieldset class="fieldset">
        <label class="label">账号</label>
        <input type="email" class="input validator" placeholder="Email" required />
        <p class="validator-hint hidden">Required</p>
      </fieldset>

      <label class="fieldset">
        <span class="label">密码</span>
        <input type="password" class="input validator" placeholder="Password" required />
        <span class="validator-hint hidden">Required</span>
      </label>

      <button class="btn btn-neutral mt-4" type="submit" @click="submitForm">登录</button>
      <button class="btn btn-ghost mt-1" type="reset">重置</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
definePageMeta({
  layout: false
})
// 登录
function submitForm(event: Event) {
  event.preventDefault();
  const router = useRouter();
  navigateTo({
    path: '/home',
    query: {
    }
  })
}
</script>

