<template>
  <div class="video-card" @click="goToVideo">
    <div class="video-cover">
      <img :src="video.cover" :alt="video.title" class="cover-img" />
      <div class="cover-overlay">
        <el-icon class="play-icon"><VideoPlay /></el-icon>
      </div>
      <div class="video-duration">{{ video.duration }}</div>
      <div v-if="video.isHot" class="video-hot-tag">
        <el-tag type="danger" effect="dark" size="small">热门</el-tag>
      </div>
    </div>
    <div class="video-info">
      <h3 class="video-title" :title="video.title">{{ video.title }}</h3>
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
      <div class="video-meta">
        <div class="upuser-info">
          <el-avatar :size="24" :src="video.upuser.avatar" />
          <span class="upuser-name">{{ video.upuser.name }}</span>
        </div>
        <span class="publish-time">{{ formatDate(video.publishedAt) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { formatNumber, formatDate } from '../mock/data.js'

const props = defineProps({
  video: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const goToVideo = () => {
  router.push({
    path: `/video/${props.video.id}`,
    query: { video: JSON.stringify(props.video) }
  })
}
</script>

<style scoped>
.video-card {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
}

.video-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.video-cover {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%;
  overflow: hidden;
}

.cover-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.video-card:hover .cover-img {
  transform: scale(1.05);
}

.cover-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.video-card:hover .cover-overlay {
  opacity: 1;
}

.play-icon {
  font-size: 48px;
  color: white;
}

.video-duration {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
}

.video-hot-tag {
  position: absolute;
  top: 8px;
  left: 8px;
}

.video-info {
  padding: 12px;
}

.video-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  line-height: 1.5;
  margin: 0 0 8px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: 42px;
}

.video-stats {
  display: flex;
  gap: 12px;
  margin-bottom: 8px;
  font-size: 12px;
  color: #999;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.video-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.upuser-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.upuser-name {
  font-size: 12px;
  color: #666;
}

.publish-time {
  font-size: 12px;
  color: #999;
}
</style>
