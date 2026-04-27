<template>
  <header class="header-nav">
    <div class="header-container">
      <div class="logo-section">
        <router-link to="/" class="logo">
          <el-icon size="32"><VideoCamera /></el-icon>
          <span class="logo-text">视频平台</span>
        </router-link>
      </div>
      
      <div class="search-section">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索视频、UP主..."
          suffix-icon="Search"
          class="search-input"
          @keyup.enter="handleSearch"
          @click="handleSearch"
        >
          <template #append>
            <el-button @click="handleSearch">
              <el-icon><Search /></el-icon>
            </el-button>
          </template>
        </el-input>
      </div>
      
      <div class="nav-section">
        <router-link to="/" class="nav-item">
          <el-icon><House /></el-icon>
          <span>首页</span>
        </router-link>
        <router-link to="/ranking" class="nav-item">
          <el-icon><Trophy /></el-icon>
          <span>排行榜</span>
        </router-link>
        <router-link to="/anime" class="nav-item">
          <el-icon><Film /></el-icon>
          <span>番剧</span>
        </router-link>
        <router-link to="/profile" class="nav-item avatar">
          <el-avatar :size="32" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const searchKeyword = ref('')
const router = useRouter()

const handleSearch = () => {
  if (searchKeyword.value.trim()) {
    router.push({
      path: '/search',
      query: { keyword: searchKeyword.value }
    })
  }
}
</script>

<style scoped>
.header-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.logo-section {
  display: flex;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  color: white;
  text-decoration: none;
}

.logo-text {
  margin-left: 8px;
  font-size: 20px;
  font-weight: bold;
}

.search-section {
  flex: 1;
  margin: 0 60px;
  max-width: 600px;
}

.search-input :deep(.el-input__wrapper) {
  border-radius: 20px 0 0 20px;
  box-shadow: none;
  background: rgba(255, 255, 255, 0.95);
}

.search-input :deep(.el-input-group__append) {
  padding: 0;
  background: transparent;
  border: none;
}

.search-input :deep(.el-input-group__append .el-button) {
  border-radius: 0 20px 20px 0;
  height: 40px;
  background: #00a1d6;
  border-color: #00a1d6;
  color: white;
}

.search-input :deep(.el-input-group__append .el-button:hover) {
  background: #008ebd;
  border-color: #008ebd;
}

.nav-section {
  display: flex;
  align-items: center;
  gap: 30px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-size: 15px;
  transition: color 0.3s;
}

.nav-item:hover {
  color: white;
}

.nav-item.avatar {
  gap: 0;
}
</style>
