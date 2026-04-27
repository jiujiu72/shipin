<template>
  <div class="category-page">
    <Sidebar />
    <div class="main-content-wrapper">
      <div class="category-header">
        <div class="category-info">
          <div class="category-icon" :style="{ background: currentCategory?.color + '20', color: currentCategory?.color }">
            <el-icon size="40"><component :is="currentCategory?.icon" /></el-icon>
          </div>
          <div class="category-text">
            <h1>{{ currentCategory?.name || '分类' }}专区</h1>
            <p>共 {{ categoryVideos.length }} 个视频</p>
          </div>
        </div>
      </div>
      
      <div class="filter-section">
        <div class="filter-item">
          <span class="filter-label">排序：</span>
          <el-radio-group v-model="sortBy" size="small">
            <el-radio-button label="hot">最热门</el-radio-button>
            <el-radio-button label="new">最新</el-radio-button>
            <el-radio-button label="view">播放量</el-radio-button>
          </el-radio-group>
        </div>
      </div>
      
      <div class="video-grid">
        <VideoCard 
          v-for="video in currentVideos" 
          :key="video.id" 
          :video="video" 
        />
      </div>
      
      <div class="empty-state" v-if="categoryVideos.length === 0">
        <el-icon size="64" :style="{ color: '#c0c4cc' }"><VideoCamera /></el-icon>
        <p>该分类暂无视频</p>
      </div>
      
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          :total="categoryVideos.length"
          layout="total, prev, pager, next, jumper"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '../components/Sidebar.vue'
import VideoCard from '../components/VideoCard.vue'
import { categories, videos } from '../mock/data.js'

const route = useRoute()

const categoryId = computed(() => route.params.categoryId)
const currentPage = ref(1)
const pageSize = ref(12)
const sortBy = ref('hot')

const currentCategory = computed(() => {
  return categories.find(c => c.id === categoryId.value)
})

const categoryVideos = computed(() => {
  const vids = videos[categoryId.value] || videos.all
  return [...vids].sort((a, b) => {
    switch (sortBy.value) {
      case 'hot':
        if (a.isHot && !b.isHot) return -1
        if (!a.isHot && b.isHot) return 1
        return b.views - a.views
      case 'new':
        return new Date(b.publishedAt) - new Date(a.publishedAt)
      case 'view':
        return b.views - a.views
      default:
        return 0
    }
  })
})

const currentVideos = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return categoryVideos.value.slice(start, end)
})

const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(categoryId, () => {
  currentPage.value = 1
})
</script>

<style scoped>
.category-page {
  display: flex;
  min-height: calc(100vh - 60px);
}

.main-content-wrapper {
  flex: 1;
  margin-left: 240px;
  padding: 20px;
  background: #f5f5f5;
  min-height: calc(100vh - 60px);
}

.category-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
}

.category-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.category-icon {
  width: 80px;
  height: 80px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-text h1 {
  font-size: 24px;
  margin: 0 0 8px 0;
  color: #333;
}

.category-text p {
  margin: 0;
  color: #909399;
  font-size: 14px;
}

.filter-section {
  background: #fff;
  border-radius: 12px;
  padding: 16px 24px;
  margin-bottom: 20px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.filter-label {
  color: #606266;
  font-size: 14px;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #909399;
}

.empty-state p {
  margin-top: 16px;
  font-size: 16px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 24px;
  padding-top: 20px;
}
</style>
