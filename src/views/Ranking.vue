<template>
  <div class="ranking-page">
    <div class="main-content-wrapper">
      <div class="page-header">
        <h1>
          <el-icon><Trophy /></el-icon>
          排行榜
        </h1>
        <p>发现热门内容，追踪最新趋势</p>
      </div>
      
      <el-tabs v-model="activeTab" class="ranking-tabs">
        <el-tab-pane label="热门榜" name="hot">
          <div class="ranking-list">
            <div 
              v-for="(video, index) in rankingData.hot" 
              :key="video.id"
              class="ranking-item"
              @click="goToVideo(video)"
            >
              <div class="rank-number" :class="'rank-' + (index + 1)">
                {{ index + 1 }}
              </div>
              <div class="video-cover">
                <img :src="video.cover" :alt="video.title" />
                <div class="video-duration">{{ video.duration }}</div>
              </div>
              <div class="video-info">
                <h3 class="video-title">{{ video.title }}</h3>
                <div class="video-meta">
                  <el-avatar :size="20" :src="video.upuser.avatar" />
                  <span class="upuser-name">{{ video.upuser.name }}</span>
                </div>
                <div class="video-stats">
                  <span class="stat-item">
                    <el-icon><View /></el-icon>
                    {{ formatNumber(video.views) }}
                  </span>
                  <span class="stat-item">
                    <el-icon><ChatDotRound /></el-icon>
                    {{ formatNumber(video.comments) }}
                  </span>
                </div>
              </div>
              <div class="trend-up" v-if="index < 3">
                <el-icon><TrendCharts /></el-icon>
                热门
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="周榜" name="weekly">
          <div class="ranking-list">
            <div 
              v-for="(video, index) in rankingData.weekly" 
              :key="video.id"
              class="ranking-item"
              @click="goToVideo(video)"
            >
              <div class="rank-number" :class="'rank-' + (index + 1)">
                {{ index + 1 }}
              </div>
              <div class="video-cover">
                <img :src="video.cover" :alt="video.title" />
                <div class="video-duration">{{ video.duration }}</div>
              </div>
              <div class="video-info">
                <h3 class="video-title">{{ video.title }}</h3>
                <div class="video-meta">
                  <el-avatar :size="20" :src="video.upuser.avatar" />
                  <span class="upuser-name">{{ video.upuser.name }}</span>
                </div>
                <div class="video-stats">
                  <span class="stat-item">
                    <el-icon><ThumbUp /></el-icon>
                    {{ formatNumber(video.likes) }}
                  </span>
                  <span class="stat-item">
                    <el-icon><View /></el-icon>
                    {{ formatNumber(video.views) }}
                  </span>
                </div>
              </div>
              <div class="trend-up" v-if="index < 3">
                <el-icon><TrendCharts /></el-icon>
                上升
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="月榜" name="monthly">
          <div class="ranking-list">
            <div 
              v-for="(video, index) in rankingData.monthly" 
              :key="video.id"
              class="ranking-item"
              @click="goToVideo(video)"
            >
              <div class="rank-number" :class="'rank-' + (index + 1)">
                {{ index + 1 }}
              </div>
              <div class="video-cover">
                <img :src="video.cover" :alt="video.title" />
                <div class="video-duration">{{ video.duration }}</div>
              </div>
              <div class="video-info">
                <h3 class="video-title">{{ video.title }}</h3>
                <div class="video-meta">
                  <el-avatar :size="20" :src="video.upuser.avatar" />
                  <span class="upuser-name">{{ video.upuser.name }}</span>
                </div>
                <div class="video-stats">
                  <span class="stat-item">
                    <el-icon><View /></el-icon>
                    {{ formatNumber(video.views) }}
                  </span>
                  <span class="stat-item">
                    <el-icon><Star /></el-icon>
                    收藏
                  </span>
                </div>
              </div>
              <div class="trend-up" v-if="index < 3">
                <el-icon><Trophy /></el-icon>
                冠军
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { rankingData, formatNumber } from '../mock/data.js'

const router = useRouter()
const activeTab = ref('hot')

const goToVideo = (video) => {
  router.push({
    path: `/video/${video.id}`,
    query: { video: JSON.stringify(video) }
  })
}
</script>

<style scoped>
.ranking-page {
  min-height: calc(100vh - 60px);
  background: #f5f5f5;
}

.main-content-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 24px;
}

.page-header h1 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 28px;
  margin: 0 0 8px 0;
  color: #333;
}

.page-header p {
  margin: 0;
  color: #909399;
}

.ranking-tabs {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.ranking-item:hover {
  background: #f5f7fa;
}

.rank-number {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  border-radius: 8px;
  background: #f0f0f0;
  color: #909399;
}

.rank-number.rank-1 {
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
  color: #fff;
}

.rank-number.rank-2 {
  background: linear-gradient(135deg, #c0c0c0 0%, #a0a0a0 100%);
  color: #fff;
}

.rank-number.rank-3 {
  background: linear-gradient(135deg, #cd7f32 0%, #b87333 100%);
  color: #fff;
}

.video-cover {
  position: relative;
  width: 160px;
  height: 90px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.video-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-duration {
  position: absolute;
  bottom: 4px;
  right: 4px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
}

.video-info {
  flex: 1;
  min-width: 0;
}

.video-title {
  font-size: 15px;
  font-weight: 500;
  margin: 0 0 8px 0;
  color: #333;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.video-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.upuser-name {
  font-size: 13px;
  color: #909399;
}

.video-stats {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: #c0c4cc;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.trend-up {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #67c23a;
  font-weight: 500;
}
</style>
