import { createRouter, createWebHashHistory } from 'vue-router'
import PracticeView from '../views/PracticeView.vue'
import HomeView from '../views/HomeView.vue'
import ChordsView from '../views/ChordsView.vue'
import ProgressionsView from '../views/ProgressionsView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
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
    {
      path: '/progressions',
      name: 'Progressions',
      component: ProgressionsView,
    },
  ],
})

export default router
