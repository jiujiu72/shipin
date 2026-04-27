<template>
  <div class="video-detail-page">
    <div class="main-content-wrapper">
      <div class="video-container">
        <div class="player-wrapper">
          <div class="fake-player" :style="{ background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` }">
            <div class="player-content">
              <el-icon size="80" class="play-icon"><VideoPlay /></el-icon>
              <h2 class="video-title-display">{{ video?.title }}</h2>
              <p class="duration-display">时长: {{ video?.duration }}</p>
              <el-button type="primary" size="large" @click="togglePlay">
                <el-icon><component :is="isPlaying ? 'Pause' : 'VideoPlay'" /></el-icon>
                {{ isPlaying ? '暂停' : '播放' }}
              </el-button>
            </div>
          </div>
        </div>
        
        <div class="video-info-section">
          <h1 class="video-title">{{ video?.title }}</h1>
          
          <div class="video-stats-bar">
            <div class="stats-left">
              <span class="stat-item">
                <el-icon><View /></el-icon>
                <span>{{ formatNumber(video?.views || 0) }}播放</span>
              </span>
              <span class="stat-item">
                <el-icon><ChatDotRound /></el-icon>
                <span>{{ formatNumber(video?.comments || 0) }}弹幕</span>
              </span>
              <span class="stat-item">
                <el-icon><Clock /></el-icon>
                <span>{{ formatDate(video?.publishedAt) }}</span>
              </span>
            </div>
            
            <div class="stats-right">
              <el-button 
                :type="isLiked ? 'success' : 'default'" 
                @click="handleLike"
              >
                <el-icon><ThumbUp /></el-icon>
                {{ formatNumber((video?.likes || 0) + (isLiked ? 1 : 0)) }}
              </el-button>
              <el-button 
                :type="isFavorited ? 'warning' : 'default'"
                @click="handleFavorite"
              >
                <el-icon><component :is="isFavorited ? 'StarFilled' : 'Star'" /></el-icon>
                {{ isFavorited ? '已收藏' : '收藏' }}
              </el-button>
              <el-button @click="handleShare">
                <el-icon><Share /></el-icon>
                分享
              </el-button>
            </div>
          </div>
          
          <div class="upuser-section">
            <div class="upuser-info">
              <el-avatar :size="48" :src="video?.upuser?.avatar" />
              <div class="upuser-detail">
                <div class="upuser-name">
                  {{ video?.upuser?.name }}
                  <el-tag v-if="video?.upuser?.followers > 100000" type="danger" size="small" effect="dark">知名UP主</el-tag>
                </div>
                <div class="upuser-stats">
                  <span>{{ formatNumber(video?.upuser?.followers || 0) }}粉丝</span>
                </div>
              </div>
            </div>
            <el-button type="primary">关注</el-button>
          </div>
          
          <div class="video-description">
            <h4>视频简介</h4>
            <p>{{ video?.description }}</p>
            <div class="video-tags">
              <el-tag 
                v-for="(tag, index) in video?.tags" 
                :key="index" 
                type="info"
                effect="plain"
                style="margin-right: 8px; margin-bottom: 8px;"
              >
                #{{ tag }}
              </el-tag>
            </div>
          </div>
        </div>
      </div>
      
      <div class="sidebar-recommend">
        <div class="recommend-header">
          <h3>相关推荐</h3>
        </div>
        <div class="recommend-list">
          <div 
            v-for="video in relatedVideos" 
            :key="video.id"
            class="recommend-item"
            @click="goToVideo(video)"
          >
            <div class="recommend-cover">
              <img :src="video.cover" :alt="video.title" />
              <div class="recommend-duration">{{ video.duration }}</div>
            </div>
            <div class="recommend-info">
              <h4 class="recommend-title">{{ video.title }}</h4>
              <div class="recommend-meta">
                <span class="recommend-views">{{ formatNumber(video.views) }}播放</span>
                <span class="recommend-up">{{ video.upuser.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { videos, formatNumber, formatDate } from '../mock/data.js'
import store from '../store/index.js'

const route = useRoute()
const router = useRouter()

const video = ref(null)
const isPlaying = ref(false)
const isLiked = ref(false)
const isFavorited = ref(false)

onMounted(() => {
  const videoId = route.params.videoId
  if (route.query.video) {
    try {
      video.value = JSON.parse(route.query.video)
    } catch {
      video.value = videos.all.find(v => v.id === videoId)
    }
  } else {
    video.value = videos.all.find(v => v.id === videoId)
  }
  
  if (video.value) {
    isLiked.value = store.isLiked(video.value.id)
    isFavorited.value = store.isFavorite(video.value.id)
    store.addToHistory(video.value)
    store.incrementView(video.value.id)
  }
})

const relatedVideos = computed(() => {
  if (!video.value) return []
  const category = video.value.category
  let related = (videos[category] || videos.all).filter(v => v.id !== video.value.id)
  if (related.length < 10) {
    related = related.concat(videos.all.filter(v => v.id !== video.value.id && !related.includes(v)))
  }
  return related.slice(0, 10)
})

const togglePlay = () => {
  isPlaying.value = !isPlaying.value
}

const handleLike = () => {
  if (video.value) {
    isLiked.value = store.toggleLike(video.value.id)
  }
}

const handleFavorite = () => {
  if (video.value) {
    isFavorited.value = store.toggleFavorite(video.value.id)
  }
}

const handleShare = () => {
  ElMessage({
    message: '分享链接已复制到剪贴板',
    type: 'success'
  })
}

const goToVideo = (vid) => {
  router.push({
    path: `/video/${vid.id}`,
    query: { video: JSON.stringify(vid) }
  })
}
</script>

<style scoped>
.video-detail-page {
  min-height: calc(100vh - 60px);
  background: #f5f5f5;
}

.main-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  gap: 20px;
}

.video-container {
  flex: 1;
  min-width: 0;
}

.player-wrapper {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: #000;
  margin-bottom: 16px;
}

.fake-player {
  width: 100%;
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.player-content {
  text-align: center;
  color: white;
}

.play-icon {
  margin-bottom: 20px;
  opacity: 0.9;
}

.video-title-display {
  font-size: 20px;
  margin-bottom: 12px;
  max-width: 600px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.duration-display {
  font-size: 14px;
  margin-bottom: 20px;
  opacity: 0.8;
}

.video-info-section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
}

.video-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 16px 0;
  color: #333;
  line-height: 1.4;
}

.video-stats-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 16px;
}

.stats-left {
  display: flex;
  gap: 20px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #909399;
}

.stats-right {
  display: flex;
  gap: 12px;
}

.upuser-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 16px;
}

.upuser-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.upuser-detail {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.upuser-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.upuser-stats {
  font-size: 12px;
  color: #909399;
}

.video-description {
  color: #606266;
  line-height: 1.6;
  font-size: 14px;
}

.video-description h4 {
  font-size: 15px;
  margin: 0 0 8px 0;
  color: #333;
}

.video-description p {
  margin: 0 0 12px 0;
}

.video-tags {
  margin-top: 12px;
}

.sidebar-recommend {
  width: 340px;
  flex-shrink: 0;
}

.recommend-header {
  background: #fff;
  border-radius: 12px 12px 0 0;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.recommend-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.recommend-list {
  background: #fff;
  border-radius: 0 0 12px 12px;
  padding: 8px 12px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.recommend-item {
  display: flex;
  gap: 12px;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.recommend-item:hover {
  background: #f5f7fa;
}

.recommend-cover {
  position: relative;
  width: 120px;
  height: 68px;
  flex-shrink: 0;
  border-radius: 6px;
  overflow: hidden;
}

.recommend-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.recommend-duration {
  position: absolute;
  bottom: 4px;
  right: 4px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 1px 4px;
  border-radius: 2px;
  font-size: 11px;
}

.recommend-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.recommend-title {
  font-size: 13px;
  font-weight: 500;
  color: #333;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.recommend-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: #909399;
}
</style>
