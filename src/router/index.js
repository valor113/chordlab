import { createRouter, createWebHistory } from 'vue-router'
import PracticeView from '../views/PracticeView.vue'
import HomeView from '../views/HomeView.vue'
import ChordsView from '../views/ChordsView.vue'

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
    {
      path: '/chords',
      name: 'Chords',
      component: ChordsView,
    },
  ],
})

export default router
