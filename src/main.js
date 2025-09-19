import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles.css'
import { useAppStore } from './stores/app'
import mitt from 'mitt'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBars, faTimes, faCartShopping, faHouse, faShirt, faUser, faStar, faHeart as faSolidHeart } from '@fortawesome/free-solid-svg-icons'
import { faHeart as faRegularHeart } from '@fortawesome/free-regular-svg-icons'

library.add(faBars, faTimes, faCartShopping, faHouse, faShirt, faUser, faSolidHeart, faRegularHeart, faStar)

const app = createApp(App)
app.config.globalProperties.$bus = mitt()

const pinia = createPinia()
app.use(pinia)
app.use(router)
app.component('FontAwesomeIcon', FontAwesomeIcon)

const store = useAppStore()
store.init()
store.applyTheme()

store.$subscribe((_m, s) => {
  localStorage.setItem('xk_products', JSON.stringify(s.products))
  localStorage.setItem('xk_cart', JSON.stringify(s.cart))
  localStorage.setItem('xk_wishlist', JSON.stringify(s.wishlist))
  localStorage.setItem('xk_compare', JSON.stringify(s.compare))
  localStorage.setItem('xk_orders', JSON.stringify(s.orders))
  localStorage.setItem('xk_users', JSON.stringify(s.users))
  localStorage.setItem('xk_user', JSON.stringify(s.user))
  localStorage.setItem('xk_coupons', JSON.stringify(s.coupons))
  localStorage.setItem('xk_reviews', JSON.stringify(s.reviews))
  localStorage.setItem('xk_theme', JSON.stringify(s.theme))
  localStorage.setItem('xk_carouselSlides', JSON.stringify(s.carouselSlides))
})

app.mount('#app')
