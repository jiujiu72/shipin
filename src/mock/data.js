const categories = [
  { id: 'game', name: '游戏', icon: 'VideoCamera', color: '#ff6b6b' },
  { id: 'life', name: '生活', icon: 'Sunny', color: '#4ecdc4' },
  { id: 'music', name: '音乐', icon: 'Headset', color: '#a55eea' },
  { id: 'tech', name: '科技', icon: 'Cpu', color: '#54a0ff' },
  { id: 'movie', name: '影视', icon: 'VideoCamera', color: '#5f27cd' },
  { id: 'anime', name: '动漫', icon: 'PictureFilled', color: '#ff9ff3' },
  { id: 'food', name: '美食', icon: 'Coffee', color: '#ff9f43' },
  { id: 'sport', name: '体育', icon: 'Dumbbell', color: '#1dd1a1' }
]

const upusers = [
  { id: 1, name: '科技up主', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 1250000, signature: '专注科技数码评测' },
  { id: 2, name: '游戏达人', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 890000, signature: '每天分享精彩游戏内容' },
  { id: 3, name: '音乐制作人', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 650000, signature: '用音乐表达情感' },
  { id: 4, name: '美食探店', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 420000, signature: '探索城市美食地图' },
  { id: 5, name: '动画解说', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 780000, signature: '带你看懂动漫' },
  { id: 6, name: '运动健身', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 350000, signature: '每天运动，健康生活' },
  { id: 7, name: '生活记录', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 280000, signature: '记录生活的美好瞬间' },
  { id: 8, name: '影视解说', avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', followers: 950000, signature: '深度解读电影世界' }
]

const generateVideos = (count, categoryId = null) => {
  const videos = []
  const titles = [
    '【4K】最新科技产品开箱体验，看完你想买吗？',
    '超燃游戏集锦，带你回顾年度最佳操作',
    '原创音乐制作过程全记录，从0到1',
    '城市美食探店vlog，发现隐藏的美味',
    '经典动漫深度解析，你不知道的细节',
    '健身教程：30天塑形计划，跟练有效',
    '日常生活记录：平凡却不平凡的一天',
    '年度最佳电影盘点，这些你都看过吗？',
    '数码设备对比评测，哪款更值得买？',
    '游戏攻略：新手入门必看技巧',
    '原创歌曲首发，写给你的情歌',
    '街头美食大挑战，能吃多少吃多少',
    '二次元宅舞精选，可爱到爆炸',
    '篮球教学：运球、投篮、过人技巧',
    '旅行vlog：探索未知的风景',
    '电视剧解析：那些被忽略的细节',
    '装机教程：小白也能自己装电脑',
    '手游推荐：2024最值得玩的手机游戏',
    '乐器演奏：用音乐讲述故事',
    '烘焙教程：在家也能做的精致甜点'
  ]
  
  const categoriesWithId = categoryId ? [categoryId] : categories.map(c => c.id)
  
  for (let i = 1; i <= count; i++) {
    const category = categoriesWithId[Math.floor(Math.random() * categoriesWithId.length)]
    const upuser = upusers[Math.floor(Math.random() * upusers.length)]
    const title = titles[Math.floor(Math.random() * titles.length)]
    const hours = Math.floor(Math.random() * 3)
    const minutes = Math.floor(Math.random() * 60)
    
    videos.push({
      id: `video_${category}_${i}_${Date.now()}`,
      title: `${title} [${i}]`,
      cover: `https://picsum.photos/360/200?random=${i}${category}`,
      category: category,
      views: Math.floor(Math.random() * 10000000) + 10000,
      likes: Math.floor(Math.random() * 500000) + 1000,
      comments: Math.floor(Math.random() * 50000) + 100,
      duration: `${hours > 0 ? hours + ':' : ''}${minutes.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      publishedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      upuser: upuser,
      description: '这是一个精彩的视频内容，包含了丰富的信息和娱乐元素。欢迎观看、点赞、收藏和分享！',
      tags: [category, '精彩', '推荐'],
      isHot: Math.random() > 0.7,
      isRecommended: Math.random() > 0.5
    })
  }
  
  return videos.sort((a, b) => {
    if (a.isHot && !b.isHot) return -1
    if (!a.isHot && b.isHot) return 1
    return b.views - a.views
  })
}

const videos = {
  all: generateVideos(100),
  game: generateVideos(30, 'game'),
  life: generateVideos(25, 'life'),
  music: generateVideos(20, 'music'),
  tech: generateVideos(25, 'tech'),
  movie: generateVideos(20, 'movie'),
  anime: generateVideos(30, 'anime'),
  food: generateVideos(20, 'food'),
  sport: generateVideos(15, 'sport')
}

const animeList = [
  {
    id: 'anime_1',
    title: '进击的巨人 最终季',
    cover: 'https://picsum.photos/300/400?random=101',
    episodes: 16,
    currentEpisode: 12,
    status: '连载中',
    rating: 9.5,
    views: 58000000,
    description: '讲述了人类与巨人之间的战斗故事，最终季将揭开所有谜团。',
    tags: ['热血', '战斗', '奇幻']
  },
  {
    id: 'anime_2',
    title: '咒术回战',
    cover: 'https://picsum.photos/300/400?random=102',
    episodes: 24,
    currentEpisode: 24,
    status: '已完结',
    rating: 9.2,
    views: 42000000,
    description: '高中生虎杖悠仁吞下特级咒物后，开始了咒术师的战斗生涯。',
    tags: ['热血', '战斗', '奇幻']
  },
  {
    id: 'anime_3',
    title: '鬼灭之刃 无限列车篇',
    cover: 'https://picsum.photos/300/400?random=103',
    episodes: 7,
    currentEpisode: 7,
    status: '已完结',
    rating: 9.4,
    views: 65000000,
    description: '炭治郎和伙伴们登上无限列车，与下弦之壹展开激烈战斗。',
    tags: ['热血', '战斗', '奇幻']
  },
  {
    id: 'anime_4',
    title: '间谍过家家',
    cover: 'https://picsum.photos/300/400?random=104',
    episodes: 25,
    currentEpisode: 12,
    status: '连载中',
    rating: 9.0,
    views: 35000000,
    description: '一个间谍、一个杀手和一个超能力者组成的"虚假"家庭的搞笑日常。',
    tags: ['搞笑', '日常', '谍战']
  },
  {
    id: 'anime_5',
    title: '葬送的芙莉莲',
    cover: 'https://picsum.photos/300/400?random=105',
    episodes: 28,
    currentEpisode: 28,
    status: '已完结',
    rating: 9.6,
    views: 38000000,
    description: '精灵魔法师芙莉莲在勇者死后，开始了漫长的旅程，回顾千年的时光。',
    tags: ['奇幻', '治愈', '冒险']
  },
  {
    id: 'anime_6',
    title: '我推的孩子',
    cover: 'https://picsum.photos/300/400?random=106',
    episodes: 11,
    currentEpisode: 11,
    status: '已完结',
    rating: 9.1,
    views: 48000000,
    description: '一名医生因意外转世，成为了他推的偶像的孩子，故事由此展开。',
    tags: ['悬疑', '剧情', '偶像']
  }
]

const rankingData = {
  hot: videos.all.slice(0, 30).sort((a, b) => b.views - a.views),
  weekly: videos.all.slice(0, 20).sort((a, b) => b.likes - a.likes),
  monthly: videos.all.slice(0, 25).sort((a, b) => b.views - a.views)
}

const formatNumber = (num) => {
  if (num >= 100000000) {
    return (num / 100000000).toFixed(1) + '亿'
  } else if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toString()
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now - date
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60))
      return minutes > 0 ? `${minutes}分钟前` : '刚刚'
    }
    return `${hours}小时前`
  } else if (days < 7) {
    return `${days}天前`
  } else {
    return date.toLocaleDateString('zh-CN')
  }
}

export {
  categories,
  upusers,
  videos,
  animeList,
  rankingData,
  formatNumber,
  formatDate,
  generateVideos
}
