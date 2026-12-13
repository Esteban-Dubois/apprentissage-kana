import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'accueil',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/all',
    name: 'afficher-tout-les-kanas',
    component: () => import('@/views/AfficherCarteView.vue')
  },
  {
    path: '/qcm',
    name: 'afficher-qcm',
    component: () => import('@/views/AfficherQCMView.vue')
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router