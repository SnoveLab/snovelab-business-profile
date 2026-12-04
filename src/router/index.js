import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'

const NAVBAR_OFFSET = 72

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/blog', name: 'BlogList', component: () => import('@/pages/BlogList.vue') },
  { path: '/blog/:slug', name: 'BlogDetail', component: () => import('@/pages/BlogDetail.vue') },
  { path: '/changelog', name: 'Changelog', component: () => import('@/pages/Changelog.vue') },
  { path: '/privacy', name: 'Privacy', component: () => import('@/pages/StaticPage.vue'), props: { pageId: 'privacy' } },
  { path: '/terms', name: 'Terms', component: () => import('@/pages/StaticPage.vue'), props: { pageId: 'terms' } },
  // URL lama dari situs Hugo
  { path: '/en/:rest(.*)*', redirect: to => `/${[to.params.rest].flat().join('/')}` },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('@/pages/NotFound.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior (to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash && to.hash !== '#top') {
      return { el: to.hash, top: NAVBAR_OFFSET, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
