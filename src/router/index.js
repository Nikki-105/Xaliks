import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Products from '../pages/Products.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Cart from '../pages/Cart.vue'
import Checkout from '../pages/Checkout.vue'
import Orders from '../pages/Orders.vue'
import Wishlist from '../pages/Wishlist.vue'
import Compare from '../pages/Compare.vue'
import Profile from '../pages/Profile.vue'
import About from '../pages/About.vue'
import AdminDashboard from '../pages/AdminDashboard.vue'
import Login from '../pages/Login.vue'
import NotFound from '../pages/NotFound.vue'
import { useAppStore } from '../stores/app'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/products', component: Products },
    { path: '/product/:id', component: ProductDetail },
    { path: '/cart', component: Cart },
    { path: '/checkout', component: Checkout, meta:{ requiresAuth:true } },
    { path: '/orders', component: Orders, meta:{ requiresAuth:true } },
    { path: '/wishlist', component: Wishlist },
    { path: '/compare', component: Compare },
    { path: '/profile', component: Profile, meta:{ requiresAuth:true } },
    { path: '/address', component: () => import('../pages/Address.vue'), meta:{ requiresAuth:true } },
    { path: '/about', component: About },
    { path: '/admin', component: AdminDashboard, meta:{ requiresAdmin:true } },
    { path: '/login', component: Login },
    { path: '/:pathMatch(.*)*', name:'NotFound', component: NotFound }
  ],
  scrollBehavior(){ return { top:0 } }
})

router.beforeEach((to, _from, next) => {
  const store = useAppStore()
  const isLogged = store.user && store.user.role !== 'guest'
  const isAdmin = isLogged && store.user.role === 'admin'
  if (to.meta.requiresAdmin && !isAdmin) return next('/login')
  if (to.meta.requiresAuth && !isLogged) return next('/login')
  next()
})

export default router
