import { createRouter, createWebHistory } from 'vue-router'
import PracticeView from '../views/PracticeView.vue'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/practice',
      name: 'Practice',
      component: PracticeView,
    },
    {
      path: '/',
      name: 'Home',
      component: HomeView,
    },
  ],
})

export default router
