import { createRouter, createWebHistory } from 'vue-router'
import SavedListView from '@/views/Homepage.vue'
import WeatherView from '@/views/WeatherView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'saved-list',
      component: SavedListView,
    },
    {
      path: '/weather/:city',
      name: 'weather-detail',
      component: WeatherView,
    },
  ],
})

export default router
