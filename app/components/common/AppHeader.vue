<template>
  <div class="navbar bg-base-100 shadow-sm fixed top-0 left-0 right-0 p-0">
    <div class="navbar-start">
      <div class="flex items-center">
        <div class="w-8 h-8 ml-4">
          <img src="~/assets/imgs/logo.png" alt="">
        </div>
        <span class="text-lg font-bold ml-2">赞美愚者</span>
      </div>
    </div>
    <div class="navbar-center">
      <ul class="menu menu-horizontal items-center gap-2">
        <li class="bg-green-300 font-bold hover:bg-green-200 rounded-sm">
          <a href="/" class="router-link-active router-link-exact-active" aria-current="page">
            <Icon name="heroicons:home" />
             诡秘之主
          </a>
        </li>
        <li class="font-bold hover:bg-green-200 rounded-sm">
          <a href="/tools" class="">
            <Icon name="heroicons:tag" />
            剑来
          </a>
        </li>
        <li class="font-bold hover:bg-green-200 rounded-sm">
          <a href="/blog" class="">
            <Icon name="heroicons:folder" />
            风姿物语
          </a>
        </li>
        <li class="font-bold hover:bg-green-200 rounded-sm">
          <a href="/about" class="">
            <Icon name="heroicons:user" />
            关于
          </a>
        </li>
      </ul>
    </div>
    <div class="navbar-end">
      <!-- <button class="btn btn-ghost btn-circle">
        <Icon name="heroicons:sun" style="font-size:20px;" />
      </button>
      <button class="btn btn-ghost btn-circle">
        <Icon name="simple-icons:github" style="font-size:20px;" />
      </button>
      <button class="btn btn-ghost btn-circle">
        <Icon name="heroicons:user" style="font-size:20px;" />
      </button> -->
      <Dock class="mb-0 mt-0 mx-0 border-0">
        <DockIcon class="hover:bg-green-200 rounded-sm">
          <Icon
            name="mdi:github"
            class="size-full"
          />
        </DockIcon>
        <DockSeparator />
        <DockIcon class="hover:bg-green-200 rounded-sm">
          <Icon
            name="logos:google-drive"
            class="size-full"
          />
        </DockIcon>
        <DockIcon class="hover:bg-green-200 rounded-sm">
          <Icon
            name="logos:notion-icon"
            class="size-full"
          />
        </DockIcon>
        <DockIcon @click="handleLoginClick" class="hover:bg-green-200 rounded-sm">
          <Icon
            name="logos:whatsapp-icon"
            class="size-full"
          />
        </DockIcon>
      </Dock>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const handleLoginClick = () => {
  router.push({
    path: '/login',
    query: {
      
    }
  })
}
</script>