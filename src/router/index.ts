import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/pokemon/:id(\\d+)/:form?',
      name: 'pokemon',
      component: () => import('@/views/PokemonView.vue'),
      // Params are always strings, so the id is converted here.
      props: (route) => ({ id: Number(route.params.id), form: route.params.form || undefined }),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
