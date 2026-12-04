import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const routes = [
  { path: '/', redirect: '/catalogo' },
  { path: '/login', name: 'Login', component: LoginView },
  { 
    path: '/catalogo', 
    name: 'Catalogo', 
    component: CatalogoView,
    meta: { requerAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const usuarioLogado = localStorage.getItem('usuarioLogado')
  if (to.meta.requerAuth && !usuarioLogado) {
    next('/login')
  } else {
    next()
  }
})

export default router