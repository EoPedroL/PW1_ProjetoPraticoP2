import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const routes = [
  { path: '/', redirect: '/catalogo' },
  { path: '/login', name: 'Login', component: LoginView },
  { 
    path: '/catalogo', 
    name: 'Catalogo', 
    component: CatalogoView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router