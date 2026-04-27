<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-section">
        <h3>关于我们</h3>
        <ul>
          <li><a href="#">平台介绍</a></li>
          <li><a href="#">联系我们</a></li>
          <li><a href="#">加入我们</a></li>
        </ul>
      </div>
      
      <div class="footer-section">
        <h3>帮助中心</h3>
        <ul>
          <li><a href="#">常见问题</a></li>
          <li><a href="#">用户协议</a></li>
          <li><a href="#">隐私政策</a></li>
        </ul>
      </div>
      
      <div class="footer-section">
        <h3>创作中心</h3>
        <ul>
          <li><a href="#">投稿须知</a></li>
          <li><a href="#">创作学院</a></li>
          <li><a href="#">收益说明</a></li>
        </ul>
      </div>
      
      <div class="footer-section logo-section">
        <div class="logo">
          <el-icon size="40"><VideoCamera /></el-icon>
          <span class="logo-text">视频平台</span>
        </div>
        <p class="slogan">发现精彩内容，分享美好生活</p>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; 2024 视频平台. All Rights Reserved.</p>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.footer {
  background: #2c3e50;
  color: #ecf0f1;
  margin-top: 40px;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.footer-section {
  flex: 1;
  min-width: 200px;
  margin-bottom: 20px;
}

.footer-section h3 {
  font-size: 16px;
  margin-bottom: 15px;
  color: white;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section li {
  margin-bottom: 8px;
}

.footer-section a {
  color: #bdc3c7;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-section a:hover {
  color: #00a1d6;
}

.logo-section {
  text-align: right;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.logo-text {
  margin-left: 10px;
  font-size: 20px;
  font-weight: bold;
}

.slogan {
  color: #bdc3c7;
  font-size: 14px;
}

.footer-bottom {
  border-top: 1px solid #34495e;
  padding: 20px;
  text-align: center;
  color: #95a5a6;
  font-size: 14px;
}
</style>
