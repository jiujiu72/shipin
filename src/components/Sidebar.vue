<template>
  <div class="sidebar">
    <el-menu
      :default-active="activeCategory"
      background-color="#fff"
      text-color="#606266"
      active-text-color="#00a1d6"
      :collapse="isCollapse"
      @select="handleSelect"
    >
      <el-menu-item index="/">
        <el-icon><Fire /></el-icon>
        <template #title>热门推荐</template>
      </el-menu-item>
      
      <el-menu-item-group>
        <template #title>
          <span v-if="!isCollapse">分区</span>
        </template>
        <el-menu-item 
          v-for="category in categories" 
          :key="category.id"
          :index="`/category/${category.id}`"
        >
          <el-icon><component :is="category.icon" /></el-icon>
          <template #title>{{ category.name }}</template>
        </el-menu-item>
      </el-menu-item-group>
      
      <el-menu-item index="/ranking">
        <el-icon><Trophy /></el-icon>
        <template #title>排行榜</template>
      </el-menu-item>
      
      <el-menu-item index="/anime">
        <el-icon><Film /></el-icon>
        <template #title>番剧专区</template>
      </el-menu-item>
    </el-menu>
    
    <div class="collapse-btn" @click="isCollapse = !isCollapse">
      <el-icon><component :is="isCollapse ? 'Expand' : 'Fold'" /></el-icon>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const isCollapse = ref(false)
const route = useRoute()
const router = useRouter()

const categories = [
  { id: 'game', name: '游戏', icon: 'VideoCamera' },
  { id: 'life', name: '生活', icon: 'Sunny' },
  { id: 'music', name: '音乐', icon: 'Headset' },
  { id: 'tech', name: '科技', icon: 'Cpu' },
  { id: 'movie', name: '影视', icon: 'VideoCamera' },
  { id: 'anime', name: '动漫', icon: 'PictureFilled' },
  { id: 'food', name: '美食', icon: 'Coffee' },
  { id: 'sport', name: '体育', icon: 'Dumbbell' }
]

const activeCategory = computed(() => {
  if (route.path === '/') return '/'
  if (route.path.startsWith('/category/')) {
    const categoryId = route.path.split('/')[2]
    return `/category/${categoryId}`
  }
  if (route.path === '/ranking') return '/ranking'
  if (route.path === '/anime') return '/anime'
  return '/'
})

const handleSelect = (index) => {
  router.push(index)
}
</script>

<style scoped>
.sidebar {
  width: 240px;
  min-height: calc(100vh - 60px);
  background: #fff;
  border-right: 1px solid #e4e7ed;
  position: fixed;
  top: 60px;
  left: 0;
  transition: width 0.3s;
  z-index: 999;
}

.sidebar:deep(.el-menu) {
  border-right: none;
}

.sidebar:deep(.el-menu-item) {
  height: 48px;
  line-height: 48px;
}

.sidebar:deep(.el-menu-item-group__title) {
  padding: 10px 20px;
  font-size: 13px;
  color: #909399;
}

.collapse-btn {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #909399;
  transition: all 0.3s;
}

.collapse-btn:hover {
  background: #00a1d6;
  color: white;
}

.sidebar.collapsed {
  width: 64px;
}

.sidebar.collapsed :deep(.el-menu-item span) {
  display: none;
}

.sidebar.collapsed :deep(.el-menu-item-group__title) {
  display: none;
}
</style>
