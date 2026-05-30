import { createRouter, createWebHistory } from 'vue-router'
import LibrosView from '../views/LibrosView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
  path: '/editarLibro/:id',
  name: 'editarLibro',
  component: () => import('../views/EditarLibroView.vue'),
},
    {
      path: '/',
      name: 'libros',
      component: LibrosView,
    },
    {
      path: '/nuevoLibro',
      name: 'nuevoLibro',
      component: () => import('../views/NuevoLibroView.vue'),
    },
  ],
})

export default router