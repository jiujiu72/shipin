<template>
  <div class="profile-page">
    <div class="main-content-wrapper">
      <div class="profile-header">
        <div class="avatar-section">
          <el-avatar :size="100" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
          <div class="user-info">
            <h2 class="username">用户昵称</h2>
            <p class="signature">这是一段个性签名，记录生活的点滴...</p>
            <div class="user-stats">
              <div class="stat-item">
                <span class="stat-value">128</span>
                <span class="stat-label">关注</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">1,256</span>
                <span class="stat-label">粉丝</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">56</span>
                <span class="stat-label">获赞</span>
              </div>
            </div>
          </div>
          <el-button type="primary">编辑资料</el-button>
        </div>
      </div>
      
      <div class="profile-content">
        <el-tabs v-model="activeTab" class="profile-tabs">
          <el-tab-pane label="我的收藏" name="favorites">
            <div class="content-section">
              <div class="section-header">
                <h3>收藏的视频 ({{ favorites.length }})</h3>
              </div>
              <div class="video-grid" v-if="favorites.length > 0">
                <VideoCard 
                  v-for="video in favorites" 
                  :key="video.id" 
                  :video="video" 
                />
              </div>
              <div class="empty-state" v-else>
                <el-icon size="64" :style="{ color: '#c0c4cc' }"><Star /></el-icon>
                <p>暂无收藏视频</p>
                <p class="hint">快去发现精彩内容吧</p>
                <el-button type="primary" @click="goHome">浏览热门</el-button>
              </div>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="观看历史" name="history">
            <div class="content-section">
              <div class="section-header">
                <h3>观看历史 ({{ history.length }})</h3>
                <el-button text type="danger" @click="clearHistory">
                  <el-icon><Delete /></el-icon>
                  清空历史
                </el-button>
              </div>
              <div class="video-grid" v-if="history.length > 0">
                <VideoCard 
                  v-for="video in history" 
                  :key="video.id" 
                  :video="video" 
                />
              </div>
              <div class="empty-state" v-else>
                <el-icon size="64" :style="{ color: '#c0c4cc' }"><Clock /></el-icon>
                <p>暂无观看历史</p>
                <p class="hint">开始你的探索之旅吧</p>
              </div>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="我的投稿" name="uploads">
            <div class="content-section">
              <div class="section-header">
                <h3>我的投稿 (0)</h3>
                <el-button type="primary">
                  <el-icon><Upload /></el-icon>
                  投稿视频
                </el-button>
              </div>
              <div class="empty-state">
                <el-icon size="64" :style="{ color: '#c0c4cc' }"><VideoCamera /></el-icon>
                <p>暂无投稿视频</p>
                <p class="hint">上传你的第一个视频吧</p>
              </div>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="设置" name="settings">
            <div class="content-section">
              <div class="section-header">
                <h3>账户设置</h3>
              </div>
              <el-form label-width="100px" class="settings-form">
                <el-form-item label="用户名">
                  <el-input v-model="settings.username" placeholder="请输入用户名" />
                </el-form-item>
                <el-form-item label="昵称">
                  <el-input v-model="settings.nickname" placeholder="请输入昵称" />
                </el-form-item>
                <el-form-item label="性别">
                  <el-radio-group v-model="settings.gender">
                    <el-radio label="male">男</el-radio>
                    <el-radio label="female">女</el-radio>
                    <el-radio label="secret">保密</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="个性签名">
                  <el-input 
                    v-model="settings.signature" 
                    type="textarea" 
                    :rows="3"
                    placeholder="请输入个性签名"
                    maxlength="100"
                    show-word-limit
                  />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary">保存修改</el-button>
                  <el-button>取消</el-button>
                </el-form-item>
              </el-form>
              
              <div class="section-header" style="margin-top: 30px;">
                <h3>通知设置</h3>
              </div>
              <div class="notification-settings">
                <div class="setting-item">
                  <span>系统通知</span>
                  <el-switch v-model="notification.system" />
                </div>
                <div class="setting-item">
                  <span>评论提醒</span>
                  <el-switch v-model="notification.comment" />
                </div>
                <div class="setting-item">
                  <span>点赞提醒</span>
                  <el-switch v-model="notification.like" />
                </div>
                <div class="setting-item">
                  <span>关注更新</span>
                  <el-switch v-model="notification.follow" />
                </div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import VideoCard from '../components/VideoCard.vue'
import store from '../store/index.js'
import { videos } from '../mock/data.js'

const router = useRouter()
const activeTab = ref('favorites')

const settings = ref({
  username: 'user_001',
  nickname: '用户昵称',
  gender: 'secret',
  signature: '这是一段个性签名，记录生活的点滴...'
})

const notification = ref({
  system: true,
  comment: true,
  like: true,
  follow: true
})

const history = computed(() => {
  return store.getHistory()
})

const favorites = computed(() => {
  const favoriteIds = store.getFavorites()
  return videos.all.filter(v => favoriteIds.includes(v.id))
})

const goHome = () => {
  router.push('/')
}

const clearHistory = () => {
  ElMessageBox.confirm('确定要清空观看历史吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.state.history = []
    ElMessage.success('观看历史已清空')
  }).catch(() => {})
}
</script>

<style scoped>
.profile-page {
  min-height: calc(100vh - 60px);
  background: #f5f5f5;
}

.main-content-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.profile-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
}

.avatar-section {
  display: flex;
  align-items: flex-start;
  gap: 24px;
}

.user-info {
  flex: 1;
}

.username {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: #333;
}

.signature {
  margin: 0 0 16px 0;
  color: #606266;
  font-size: 14px;
}

.user-stats {
  display: flex;
  gap: 32px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.stat-label {
  font-size: 13px;
  color: #909399;
}

.profile-content {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
}

.content-section {
  padding-top: 10px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header h3 {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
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

.settings-form {
  max-width: 500px;
}

.notification-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 400px;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.setting-item:last-child {
  border-bottom: none;
}
</style>
