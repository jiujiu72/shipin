import { reactive } from 'vue'

const state = reactive({
  favorites: [],
  likes: [],
  viewCounts: {},
  history: []
})

const store = {
  state,
  
  toggleFavorite(videoId) {
    const index = state.favorites.indexOf(videoId)
    if (index > -1) {
      state.favorites.splice(index, 1)
      return false
    } else {
      state.favorites.push(videoId)
      return true
    }
  },
  
  isFavorite(videoId) {
    return state.favorites.includes(videoId)
  },
  
  toggleLike(videoId) {
    const index = state.likes.indexOf(videoId)
    if (index > -1) {
      state.likes.splice(index, 1)
      return false
    } else {
      state.likes.push(videoId)
      return true
    }
  },
  
  isLiked(videoId) {
    return state.likes.includes(videoId)
  },
  
  incrementView(videoId) {
    if (!state.viewCounts[videoId]) {
      state.viewCounts[videoId] = 0
    }
    state.viewCounts[videoId]++
  },
  
  addToHistory(video) {
    const index = state.history.findIndex(v => v.id === video.id)
    if (index > -1) {
      state.history.splice(index, 1)
    }
    state.history.unshift(video)
    if (state.history.length > 50) {
      state.history.pop()
    }
  },
  
  getHistory() {
    return state.history
  },
  
  getFavorites() {
    return state.favorites
  }
}

export default store
