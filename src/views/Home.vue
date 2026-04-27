<template>
  <div class="home-page">
    <Sidebar />
    <div class="main-content-wrapper">
      <div class="banner-section">
        <el-carousel height="240px" indicator-position="outside">
          <el-carousel-item v-for="(banner, index) in banners" :key="index">
            <div class="banner-item" :style="{ background: banner.gradient }">
              <div class="banner-content">
                <h2>{{ banner.title }}</h2>
                <p>{{ banner.description }}</p>
                <el-button type="primary" size="large">立即观看</el-button>
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
      
      <div class="category-section">
        <div class="section-header">
          <h3 class="section-title">
            <el-icon><Grid /></el-icon>
            分区导航
          </h3>
        </div>
        <div class="category-grid">
          <router-link 
            v-for="category in categories" 
            :key="category.id"
            :to="`/category/${category.id}`"
            class="category-item"
          >
            <div class="category-icon" :style="{ background: category.color + '20', color: category.color }">
              <el-icon size="28"><component :is="category.icon" /></el-icon>
            </div>
            <span class="category-name">{{ category.name }}</span>
          </router-link>
        </div>
      </div>
      
      <div class="hot-section">
        <div class="section-header">
          <h3 class="section-title">
            <el-icon><Fire /></el-icon>
            热门推荐
          </h3>
          <router-link to="/ranking" class="more-link">
            查看更多 <el-icon><ArrowRight /></el-icon>
          </router-link>
        </div>
        <div class="video-grid">
          <VideoCard 
            v-for="video in hotVideos" 
            :key="video.id" 
            :video="video" 
          />
        </div>
      </div>
      
      <div class="latest-section">
        <div class="section-header">
          <h3 class="section-title">
            <el-icon><Clock /></el-icon>
            最新更新
          </h3>
        </div>
        <div class="video-grid">
          <VideoCard 
            v-for="video in latestVideos" 
            :key="video.id" 
            :video="video" 
          />
        </div>
      </div>
      
      <div class="recommend-section">
        <div class="section-header">
          <h3 class="section-title">
            <el-icon><Star /></el-icon>
            为你推荐
          </h3>
        </div>
        <div class="video-grid">
          <VideoCard 
            v-for="video in currentVideos" 
            :key="video.id" 
            :video="video" 
          />
        </div>
        
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="currentPage"
            :page-size="pageSize"
            :total="allVideos.length"
            layout="prev, pager, next"
            @current-change="handlePageChange"
          />
        </div>
        
        <div class="load-more-wrapper" v-if="!isAllLoaded">
          <el-button type="primary" plain @click="loadMore" :loading="isLoading">
            加载更多
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import VideoCard from '../components/VideoCard.vue'
import { categories, videos, formatNumber } from '../mock/data.js'

const banners = [
  {
    title: '热门视频推荐',
    description: '精选优质内容，发现更多精彩',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    title: '新番上线',
    description: '最新动漫番剧，追番不等待',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    title: '科技前沿',
    description: '探索未来科技，掌握最新资讯',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  }
]

const currentPage = ref(1)
const pageSize = ref(12)
const isLoading = ref(false)
const loadedPages = ref(1)

const allVideos = computed(() => videos.all)

const hotVideos = computed(() => {
  return allVideos.value.filter(v => v.isHot).slice(0, 8)
})

const latestVideos = computed(() => {
  return [...allVideos.value]
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, 8)
})

const currentVideos = computed(() => {
  const start = 0
  const end = loadedPages.value * pageSize.value
  return allVideos.value.slice(start, end)
})

const isAllLoaded = computed(() => {
  return currentVideos.value.length >= allVideos.value.length
})

const handlePageChange = (page) => {
  currentPage.value = page
}

const loadMore = () => {
  isLoading.value = true
  setTimeout(() => {
    loadedPages.value++
    isLoading.value = false
  }, 500)
}
</script>

<style scoped>
.home-page {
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

.banner-section {
  margin-bottom: 24px;
}

.banner-item {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  border-radius: 12px;
  color: white;
}

.banner-content h2 {
  font-size: 32px;
  margin-bottom: 12px;
  font-weight: 600;
}

.banner-content p {
  font-size: 16px;
  margin-bottom: 24px;
  opacity: 0.9;
}

.category-section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.more-link {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #00a1d6;
  text-decoration: none;
  font-size: 14px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 16px;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s;
}

.category-item:hover {
  background: #f5f7fa;
  transform: translateY(-2px);
}

.category-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.hot-section,
.latest-section,
.recommend-section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.load-more-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
