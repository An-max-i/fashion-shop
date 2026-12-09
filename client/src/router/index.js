import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductView from '../views/ProductView.vue'
import CartView from '../views/CartView.vue'
import CatalogView from '../views/CatalogView.vue'
import AdminView from '../views/AdminView.vue'
import AuthView from '../views/AuthView.vue'
import FavouritesView from '../views/FavouritesView.vue'
import ProfileView from '../views/ProfileView.vue'
import LifestyieView from '@/views/LifestyieView.vue'
import FashionView from '@/views/FashionvView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalog', name: 'catalog', component: CatalogView },
    { path: '/product/:id', name: 'product', component: ProductView },
    { path: '/cart', name: 'cart', component: CartView },
    { path: '/admin', name: 'admin', component: AdminView },
    { path: '/auth', name: 'auth', component: AuthView },
    { path: '/favourites', name: 'favourites', component: FavouritesView },
    { path: '/profile', name: 'profile', component: ProfileView},
    { path: '/lifestyle', name: 'lifestyle', component: LifestyieView},
    { path: '/fashion', name: 'fashion', component: FashionView },


  ],
})

export default router
