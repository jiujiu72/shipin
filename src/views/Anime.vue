<template>
  <div class="anime-page">
    <div class="main-content-wrapper">
      <div class="page-header">
        <h1>
          <el-icon><Film /></el-icon>
          番剧专区
        </h1>
        <p>追番不等待，新番抢先看</p>
      </div>
      
      <div class="banner-carousel">
        <el-carousel height="200px" indicator-position="outside">
          <el-carousel-item>
            <div class="carousel-item" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
              <div class="carousel-content">
                <h2>2024冬季新番来袭</h2>
                <p>多部热门番剧同步更新</p>
              </div>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="carousel-item" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%)">
              <div class="carousel-content">
                <h2>完结番剧回顾</h2>
                <p>经典作品不容错过</p>
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
      
      <div class="section-container">
        <div class="section-header">
          <h3>
            <el-icon><Fire /></el-icon>
            热门番剧
          </h3>
        </div>
        <div class="anime-grid">
          <div 
            v-for="anime in animeList" 
            :key="anime.id"
            class="anime-card"
          >
            <div class="anime-cover">
              <img :src="anime.cover" :alt="anime.title" />
              <div class="anime-status">
                <el-tag :type="anime.status === '连载中' ? 'danger' : 'success'" size="small">
                  {{ anime.status }}
                </el-tag>
              </div>
              <div class="anime-episode">
                更新至第{{ anime.currentEpisode }}话
              </div>
            </div>
            <div class="anime-info">
              <h4 class="anime-title">{{ anime.title }}</h4>
              <div class="anime-tags">
                <el-tag 
                  v-for="(tag, index) in anime.tags" 
                  :key="index"
                  size="small"
                  type="info"
                  effect="plain"
                >
                  {{ tag }}
                </el-tag>
              </div>
              <div class="anime-stats">
                <span class="stat-rating">
                  <el-icon><Star /></el-icon>
                  {{ anime.rating }}分
                </span>
                <span class="stat-views">
                  {{ formatNumber(anime.views) }}播放
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="section-container">
        <div class="section-header">
          <h3>
            <el-icon><Clock /></el-icon>
            追番时间表
          </h3>
        </div>
        <div class="schedule-tabs">
          <el-tabs v-model="activeDay">
            <el-tab-pane label="周一" name="monday">
              <div class="schedule-list">
                <div v-for="i in 4" :key="i" class="schedule-item">
                  <span class="schedule-time">{{ 18 + i }}:00</span>
                  <div class="schedule-info">
                    <h4>番剧名称 {{ i }}</h4>
                    <span>第{{ 10 + i }}话更新</span>
                  </div>
                  <el-tag size="small" type="warning">即将更新</el-tag>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="周二" name="tuesday">
              <div class="schedule-list">
                <div v-for="i in 3" :key="i" class="schedule-item">
                  <span class="schedule-time">{{ 19 + i }}:00</span>
                  <div class="schedule-info">
                    <h4>热门番剧 {{ i }}</h4>
                    <span>第{{ 8 + i }}话更新</span>
                  </div>
                  <el-tag size="small" type="success">已更新</el-tag>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="周三" name="wednesday">
              <div class="schedule-list">
                <div v-for="i in 5" :key="i" class="schedule-item">
                  <span class="schedule-time">{{ 17 + i }}:00</span>
                  <div class="schedule-info">
                    <h4>新番推荐 {{ i }}</h4>
                    <span>第{{ 5 + i }}话更新</span>
                  </div>
                  <el-tag size="small" type="info">等待更新</el-tag>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="周四" name="thursday">
              <div class="empty-schedule">
                <el-icon size="48" :style="{ color: '#c0c4cc' }"><Calendar /></el-icon>
                <p>今日暂无番剧更新</p>
              </div>
            </el-tab-pane>
            <el-tab-pane label="周五" name="friday">
              <div class="schedule-list">
                <div v-for="i in 3" :key="i" class="schedule-item">
                  <span class="schedule-time">{{ 20 + i }}:00</span>
                  <div class="schedule-info">
                    <h4>周五档番剧 {{ i }}</h4>
                    <span>第{{ 12 + i }}话更新</span>
                  </div>
                  <el-tag size="small" type="success">已更新</el-tag>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="周六" name="saturday">
              <div class="schedule-list">
                <div v-for="i in 4" :key="i" class="schedule-item">
                  <span class="schedule-time">{{ 10 + i * 2 }}:00</span>
                  <div class="schedule-info">
                    <h4>周末番剧 {{ i }}</h4>
                    <span>第{{ 6 + i }}话更新</span>
                  </div>
                  <el-tag size="small" type="warning">即将更新</el-tag>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="周日" name="sunday">
              <div class="schedule-list">
                <div v-for="i in 5" :key="i" class="schedule-item">
                  <span class="schedule-time">{{ 9 + i * 3 }}:00</span>
                  <div class="schedule-info">
                    <h4>周日精选 {{ i }}</h4>
                    <span>第{{ 4 + i }}话更新</span>
                  </div>
                  <el-tag size="small" type="success">已更新</el-tag>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { animeList, formatNumber } from '../mock/data.js'

const activeDay = ref('monday')
</script>

<style scoped>
.anime-page {
  min-height: calc(100vh - 60px);
  background: #f5f5f5;
}

.main-content-wrapper {
  max-width: 1200px;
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

.banner-carousel {
  margin-bottom: 24px;
  border-radius: 12px;
  overflow: hidden;
}

.carousel-item {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.carousel-content h2 {
  font-size: 28px;
  margin: 0 0 10px 0;
}

.carousel-content p {
  font-size: 16px;
  margin: 0;
  opacity: 0.9;
}

.section-container {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
}

.section-header {
  margin-bottom: 16px;
}

.section-header h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  margin: 0;
  color: #333;
}

.anime-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
}

.anime-card {
  cursor: pointer;
  transition: transform 0.3s;
}

.anime-card:hover {
  transform: translateY(-4px);
}

.anime-cover {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 140%;
  border-radius: 8px;
  overflow: hidden;
}

.anime-cover img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.anime-status {
  position: absolute;
  top: 8px;
  left: 8px;
}

.anime-episode {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px 8px 8px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: white;
  font-size: 12px;
}

.anime-info {
  padding: 12px 0;
}

.anime-title {
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 8px 0;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.anime-tags {
  margin-bottom: 8px;
}

.anime-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #909399;
}

.stat-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #f7ba2a;
  font-weight: 500;
}

.schedule-tabs {
  margin-top: 16px;
}

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.schedule-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border-radius: 8px;
  background: #f5f7fa;
}

.schedule-time {
  width: 80px;
  font-size: 14px;
  font-weight: 500;
  color: #606266;
}

.schedule-info {
  flex: 1;
}

.schedule-info h4 {
  margin: 0 0 4px 0;
  font-size: 15px;
  color: #333;
}

.schedule-info span {
  font-size: 13px;
  color: #909399;
}

.empty-schedule {
  text-align: center;
  padding: 40px;
  color: #909399;
}

.empty-schedule p {
  margin-top: 12px;
}
</style>
