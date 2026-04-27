<template>
  <div class="search-page">
    <div class="main-content-wrapper">
      <div class="search-header">
        <h2>搜索结果</h2>
        <p v-if="keyword">搜索关键词: "<span class="keyword">{{ keyword }}</span>"</p>
        <p v-else>请输入关键词进行搜索</p>
      </div>
      
      <div class="search-result-section" v-if="searchResults.length > 0">
        <div class="result-header">
          <h3>找到 {{ searchResults.length }} 个相关视频</h3>
          <div class="sort-options">
            <span>排序：</span>
            <el-radio-group v-model="sortBy" size="small">
              <el-radio-button label="relevance">综合</el-radio-button>
              <el-radio-button label="view">播放量</el-radio-button>
              <el-radio-button label="new">最新</el-radio-button>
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
        
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="currentPage"
            :page-size="pageSize"
            :total="searchResults.length"
            layout="total, prev, pager, next, jumper"
            @current-change="handlePageChange"
          />
        </div>
      </div>
      
      <div class="empty-state" v-else-if="keyword">
        <el-icon size="64" :style="{ color: '#c0c4cc' }"><Search /></el-icon>
        <p>没有找到与 "{{ keyword }}" 相关的视频</p>
        <p class="hint">试试其他关键词，或浏览热门视频</p>
        <el-button type="primary" @click="goHome">返回首页</el-button>
      </div>
      
      <div class="hot-search-section" v-else>
        <h3>热门搜索</h3>
        <div class="hot-tags">
          <el-tag 
            v-for="(tag, index) in hotTags" 
            :key="index"
            type="primary"
            effect="plain"
            size="large"
            class="hot-tag"
            @click="searchTag(tag)"
          >
            {{ tag }}
          </el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import VideoCard from '../components/VideoCard.vue'
import { videos } from '../mock/data.js'

const route = useRoute()
const router = useRouter()

const keyword = computed(() => route.query.keyword || '')
const currentPage = ref(1)
const pageSize = ref(12)
const sortBy = ref('relevance')

const hotTags = ['游戏', '音乐', '科技', '动漫', '美食', '电影', '健身', 'vlog']

const searchResults = computed(() => {
  if (!keyword.value) return []
  
  const kw = keyword.value.toLowerCase()
  let results = videos.all.filter(video => {
    return video.title.toLowerCase().includes(kw) ||
           video.upuser.name.toLowerCase().includes(kw) ||
           video.tags.some(tag => tag.toLowerCase().includes(kw))
  })
  
  results.sort((a, b) => {
    switch (sortBy.value) {
      case 'view':
        return b.views - a.views
      case 'new':
        return new Date(b.publishedAt) - new Date(a.publishedAt)
      case 'relevance':
      default:
        const aMatch = a.title.toLowerCase().includes(kw) ? 2 : 1
        const bMatch = b.title.toLowerCase().includes(kw) ? 2 : 1
        if (aMatch !== bMatch) return bMatch - aMatch
        return b.views - a.views
    }
  })
  
  return results
})

const currentVideos = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return searchResults.value.slice(start, end)
})

const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const searchTag = (tag) => {
  router.push({
    path: '/search',
    query: { keyword: tag }
  })
}

const goHome = () => {
  router.push('/')
}

watch(keyword, () => {
  currentPage.value = 1
})
</script>

<style scoped>
.search-page {
  min-height: calc(100vh - 60px);
  background: #f5f5f5;
}

.main-content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.search-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
}

.search-header h2 {
  margin: 0 0 12px 0;
  font-size: 20px;
  color: #333;
}

.search-header p {
  margin: 0;
  color: #606266;
}

.keyword {
  color: #00a1d6;
  font-weight: 500;
}

.search-result-section {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.result-header h3 {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #606266;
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
}

.empty-state {
  background: #fff;
  border-radius: 12px;
  padding: 60px 20px;
  text-align: center;
  color: #909399;
}

.empty-state p {
  margin: 16px 0 0 0;
  font-size: 16px;
}

.empty-state .hint {
  font-size: 14px;
  color: #c0c4cc;
  margin: 8px 0 24px 0;
}

.hot-search-section {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
}

.hot-search-section h3 {
  margin: 0 0 20px 0;
  font-size: 16px;
  color: #333;
}

.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hot-tag {
  cursor: pointer;
  transition: all 0.3s;
  padding: 8px 16px;
}

.hot-tag:hover {
  background: #00a1d6;
  border-color: #00a1d6;
  color: white;
}
</style>
