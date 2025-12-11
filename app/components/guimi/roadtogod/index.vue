<template>
  <div class="w-full h-full bg-slate-100 p-4">
    <el-tabs :tab-position="tabPosition" style="height: 100%;color: #67C23A;" class="demo-tabs">
      <!-- 永恒之暗 -->
      <el-tab-pane :label="one.name" class="flex wrap" v-for="(one, i) in roads" :key="i">
        <el-card style="width: 300px" class="m-2" v-for="(item, index) in one.arr" :key="index">
          <template #header>
            <span class="text-xl font-bold">{{ item.disabled ? item.name + '[暂无]' : item.name }}</span>
          </template>
          <img
            :src="item.img"
            style="width: 100%"
          />
          <template #footer>
            <!-- <el-tag size="large" effect="dark" color="#000" style="border: none;cursor: pointer;">查看</el-tag> -->
            <div class="flex justify-end w-full">
              <el-button type="primary" :disabled="item.disabled" color="#000" @click="openDialog(item)" :icon="ElIconView">查看</el-button>
            </div>
          </template>
        </el-card>
      </el-tab-pane>
    </el-tabs>
    <!-- 弹窗组件 -->
    <RoadDialog v-model:visible="dialogVisible" :info="info" />
  </div>
</template>

<script setup lang="ts">
import RoadDialog from "../roadDialog/index.vue";
import { ref } from 'vue'
import type { TabsInstance } from 'element-plus'

const dialogVisible = ref(false)
const tabPosition = ref<TabsInstance['tabPosition']>('left')

import img1 from '~/assets/imgs/guimi/001.jpg'
import img13 from '~/assets/imgs/guimi/013.jpg'
import img19 from '~/assets/imgs/guimi/019.jpg'
import img0 from '~/assets/imgs/guimi/000.jpg'

const roads = ref([
  {
    name: '诡秘之主',
    arr: [
      {
        name: '愚者',
        img: img19,
        disabled: false,
      },
      {
        name: '门',
        img: img0,
        disabled: true,
      },
      {
        name: '错误',
        img: img0,
        disabled: true,
      },
    ]
  },
  {
    name: '永恒之暗',
    arr: [
      {
        name: '死神',
        img: img1,
        disabled: false,
      },
      {
        name: '黑暗',
        img: img13,
        disabled: false,
      },
      {
        name: '黄昏巨人',
        img: img0,
        disabled: true,
      },
    ]
  },
  {
    name: '上帝',
    arr: [
      {
        name: '倒吊人',
        img: img0,
        disabled: true,
      },
      {
        name: '空想家',
        img: img0,
        disabled: true,
      },
      {
        name: '暴君',
        img: img0,
        disabled: true,
      },
      {
        name: '太阳',
        img: img0,
        disabled: true,
      },
      {
        name: '白塔',
        img: img0,
        disabled: true,
      },
    ]
  },
  {
    name: '毁灭天灾',
    arr: [
      {
        name: '红祭司',
        img: img0,
        disabled: true,
      },
      {
        name: '魔女',
        img: img0,
        disabled: true, 
      },
    ]
  },
  {
    name: '知识之妖',
    arr: [
      {
        name: '完美者',
        img: img0,
        disabled: true,
      },
      {
        name: '隐者',
        img: img0,
        disabled: true, 
      },
    ]
  },
  {
    name: '光之匙',
    arr: [
      {
        name: '命运之轮',
        img: img0,
        disabled: true,
      },
    ]
  },
  {
    name: '堕落母神',
    arr: [
      {
        name: '月亮',
        img: img0,
        disabled: true,
      },
      {
        name: '母亲',
        img: img0,
        disabled: true, 
      },
    ]
  },
  {
    name: '失序者',
    arr: [
      {
        name: '审判者',
        img: img0,
        disabled: true,
      },
      {
        name: '黑皇帝',
        img: img0,
        disabled: true, 
      },
    ]
  },
  {
    name: '恶魔之父',
    arr: [
      {
        name: '被缚者',
        img: img0,
        disabled: true,
      },
      {
        name: '深渊',
        img: img0,
        disabled: true, 
      },
    ]
  },
])

// 弹窗信息
const info = ref({})

// 打开弹窗
const openDialog = (item: any) => {
  info.value = item
  dialogVisible.value = true
}

</script>

