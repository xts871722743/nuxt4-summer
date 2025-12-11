<template>
  <div class="w-60 h-full bg-white">
    <el-menu
      default-active="0"
      @select="handleSelect"
      class="el-menu-vertical-demo h-full"
      active-text-color="#67C23A"
      background-color="#fff"
    >
      <el-menu-item index="0">
        <el-icon><ElIconUser /></el-icon>
        <span>首页</span>
      </el-menu-item>
      <el-menu-item index="1">
        <el-icon><ElIconUser /></el-icon>
        <span>神之途径</span>
      </el-menu-item>
      <el-menu-item index="2">
        <el-icon><ElIconMinus /></el-icon>
        <span>编年史</span>
      </el-menu-item>
      <el-menu-item index="3">
        <el-icon><ElIconDocument /></el-icon>
        <span>势力</span>
      </el-menu-item>
      <el-menu-item index="4">
        <el-icon><ElIconSetting /></el-icon>
        <span>设置</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
const handleSelect = (key) => {
  console.log(key, 'key')
  switch (key) {
    case '0':
      navigateTo({
        path: '/home',
        query: {
        }
      })
      break;
    case '1':
      navigateTo({
        path: '/mysteries/road',
        query: {
        }
      })
      break;
    case '2':
      navigateTo({
        path: '/mysteries/history',
        query: {
        }
      })
      break;
    case '3':
      navigateTo({
        path: '/mysteries/force',
        query: {
        }
      })
      break;
    case '4':
      navigateTo({
        path: '/mysteries/setting',
        query: {
        }
      })
      break;
    default:
      break;
  }
}
</script>

<style>
  .icon{
    width: 20px;
    height: 20px;
  }
</style>