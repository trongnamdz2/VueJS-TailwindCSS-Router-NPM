import { createRouter, createWebHistory } from 'vue-router'
import index from '@/views/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: index
    },
    {
      path: '/login',
      name: 'login-page',
      component: () => import ('@/views/login.vue')
    }
  ],
})

export default router
