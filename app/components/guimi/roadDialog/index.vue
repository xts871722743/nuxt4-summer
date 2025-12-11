<template>
  <el-dialog
    :title="props.info.name"
    v-model="visibleValue"
    width="1000"
  > 
    <div class="flex justify-between">
      <el-scrollbar height="600px" style="width: 500px;" ref="scrollbarRef">
        <ul class="list">
          <li v-for="(item, index) in urls" :key="index" class="list-item">
            <el-image
              :src="item"
              :zoom-rate="1.2"
              :max-scale="7"
              :min-scale="0.2"
              :preview-src-list="urls"
              show-progress
              :initial-index="4"
              fit="cover"
            />
          </li>
        </ul>
      </el-scrollbar>
      <el-scrollbar height="600px" style="width: 450px;">
        <el-collapse style="width: 450px;" v-model="activeNames" @change="handleChange">
          <el-collapse-item title="" name="1">
            <template #title="{ isActive }">
              <div :class="['font-bold text-base flex items-center', { 'is-active': isActive }]">
                <el-icon class="mr-2"><ElIconEdit /></el-icon>
                <span>途径描述</span>
              </div>
            </template>
            <div>{{ roadDetailInfo.desc }}</div>
          </el-collapse-item>
          <el-collapse-item title="" name="2">
            <template #title="{ isActive }">
              <div :class="['font-bold text-base flex items-center', { 'is-active': isActive }]">
                <el-icon class="mr-2"><ElIconMapLocation /></el-icon>
                <span>对应塔罗牌</span>
              </div>
            </template>
            <div>{{ roadDetailInfo.tarot }}</div>
          </el-collapse-item>
          <el-collapse-item title="相关势力" name="3">
            <template #title="{ isActive }">
              <div :class="['font-bold text-base flex items-center', { 'is-active': isActive }]">
                <el-icon class="mr-2"><ElIconCoin /></el-icon>
                <span>相关势力</span>
              </div>
            </template>
            <div>
              <el-tag type="info" color="rgb(196, 86, 86)" class="mr-2 mb-2" v-for="value in roadDetailInfo.relatedInfluence">
                <span class="text-white">{{ value }}</span>
              </el-tag>
            </div>
          </el-collapse-item>
          <el-collapse-item title="" name="4">
            <template #title="{ isActive }">
              <div :class="['font-bold text-base flex items-center', { 'is-active': isActive }]">
                <el-icon class="mr-2"><ElIconUser /></el-icon>
                <span>代表人物</span>
              </div>
            </template>
            <div>
              <el-tag type="info" color="#409EFF" class="mr-2 mb-2" v-for="value in roadDetailInfo.representPerson">
                <span class="text-white">{{ value }}</span>
              </el-tag>
            </div>
          </el-collapse-item>
          <el-collapse-item title="" name="5">
            <template #title="{ isActive }">
              <div :class="['font-bold text-base flex items-center', { 'is-active': isActive }]">
                <el-icon class="mr-2"><ElIconView /></el-icon>
                <span>神话生物形态</span>
              </div>
            </template>
            <div>{{ roadDetailInfo.mythicalBiomorph }}</div>
          </el-collapse-item>
          <el-collapse-item title="" name="6">
            <template #title="{ isActive }">
              <div :class="['font-bold text-base flex items-center', { 'is-active': isActive }]">
                <el-icon class="mr-2"><ElIconStar /></el-icon>
                <span>源质</span>
              </div>
            </template>
            <div>
              <el-tag type="info" color="#E6A23C">
                <span class="text-white">{{ roadDetailInfo.source }}</span>
              </el-tag>
            </div>
          </el-collapse-item>
          <el-collapse-item title="" name="7">
            <template #title="{ isActive }">
              <div :class="['font-bold text-base flex items-center', { 'is-active': isActive }]">
                <el-icon class="mr-2"><ElIconBox /></el-icon>
                <span>相关物品</span>
              </div>
            </template>
            <div>
              <el-tag type="info" color="rgb(82, 155, 46)" class="mr-2 mb-2" v-for="value in roadDetailInfo.relatedItems">
                <span class="text-white">{{ value }}</span>
              </el-tag>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-scrollbar>
    </div>
    <template #footer>
      <div class="flex justify-end">
        <el-button type="primary" @click="closeDialog">关闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { srcList, srcList2, srcList3, srcList4, roadDetailInfo4 } from './data.js'
import type { ScrollbarInstance, CollapseModelValue } from 'element-plus'
import { useApiFetch } from "../../../utils/request";

const scrollbarRef = ref<ScrollbarInstance>()

const activeNames = ref(['1', '2', '3', '4', '5', '6', '7'])
const handleChange = (val: CollapseModelValue) => {
  console.log(val)
}
const roadDetailInfo = ref<any>({})

// 打开弹窗、关闭弹窗
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  info: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:visible', 'update:info'])

// const roadInfo = computed({
//   get() {
//     return props.info
//   },
//   set(newValue) {
//     emit("update:info", newValue)
//   }
// })
  // if (roadInfo.value.name) {
  //   const data = await useApiFetch(`/api/road/${roadInfo.value.name}`, {
  //     method: 'get',
  //   })
  //   console.log('data', data.value)
  // }
  watch(() => props.info.name, async (newName) => {
    if (newName) {
      const data = await useApiFetch(`/api/road`, {
        method: 'get',
        params: {
          name: newName
        }
      })
      roadDetailInfo.value = data.value.data
      console.log('data', data.value)
    }
  })

const urls = computed(() => {
  if (!props.info || !props.info.name) {
    return []
  }
  console.log('roadInfo.value.name', props.info.name)
  switch (props.info.name) {
    case '死神':
      return srcList
    case '黑暗':
      console.log('srcList2', srcList2)
      return srcList2
    case '魔女':  
      return srcList3
    case '愚者':
      return srcList4
    default:
      // 默认返回空数组
      return []
  }
})

const visibleValue = computed({
  get() {
    return props.visible
  },
  set(newValue) {
    emit("update:visible", newValue)
  }
})

const closeDialog = () => {
  if (scrollbarRef.value) {
    scrollbarRef.value.setScrollTop(0)
  }
  visibleValue.value = false
}

onMounted(() => {
  
})
</script>

<style scoped lang="scss">
.list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.list-item {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  img {
    width: 100%;
    height: auto;
    display: block;
  }
}
</style>
