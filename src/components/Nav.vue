<template>
  <nav ref="navRef" class="bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800 sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
      <div class="flex justify-between gap-4">
        <RouterLink to="/" class="font-extrabold tracking-wide text-2xl text-gray-900 dark:text-white">Xaliks</RouterLink>

      </div>
      <div class="flex items-center gap-4">
        <div class="hidden md:flex items-center gap-6"><RouterLink
            v-for="item in filteredMenuItems"
            :key="item.name"
            :to="item.to"
            class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
            :class="{ 'text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600 dark:border-blue-400': isActive(item.to) }"
          >
            {{ item.name }}
          </RouterLink></div>
        <button @click="toggleMenu" class="md:hidden text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-transform duration-200 hover:scale-110">
          <FontAwesomeIcon :icon="menuOpen ? 'fa-solid fa-times' : 'fa-solid fa-bars'" class="w-6 h-6" />
        </button>
        <div v-if="menuOpen" ref="menuRef" class="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800 py-4 px-4 animate-slide-down">
          <RouterLink
            v-for="item in filteredMenuItems"
            :key="item.name"
            :to="item.to"
            class="block py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
            :class="{ 'text-blue-600 dark:text-blue-400 font-semibold': isActive(item.to) }"
            @click="menuOpen = false"
          >
            {{ item.name }}
          </RouterLink>
        </div>

        <RouterLink to="/cart" class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition relative">
          <FontAwesomeIcon icon="fa-solid fa-cart-shopping" class="w-6 h-6" />
          <span v-if="cartCount > 0" class="absolute -top-2 -right-2 inline-block bg-amber-400 text-slate-900 text-xs font-semibold rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center">{{ cartCount }}</span>
        </RouterLink>
        <RouterLink v-if="!isLogged" to="/login" class="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition">Login</RouterLink>
        <div v-else class="flex items-center gap-2">
          <img
            :src="userPhoto || defaultAvatar"
            alt="User Avatar"
            class="w-8 h-8 rounded-full cursor-pointer border-2 border-gray-300 dark:border-slate-600"
            @click="goToProfile"
          />
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { useAppStore } from '../stores/app'
import ThemeToggle from './ThemeToggle.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { onMounted, onBeforeUnmount } from 'vue'

const store = useAppStore()
const router = useRouter()
const route = useRoute()

const menuOpen = ref(false)
const menuRef = ref(null)

function handleClickOutside(event) {
  if (menuRef.value && !menuRef.value.contains(event.target)) {
    menuOpen.value = false
  }
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

const menuItems = [
  { name: 'Products', to: '/products' },
  { name: 'Compare', to: '/compare' },
  { name: 'Wishlist', to: '/wishlist' },
  { name: 'Admin', to: '/admin' }
]

const cartCount = ref(store.cart.reduce((a, b) => a + b.qty, 0))

watch(() => store.cart, (newCart) => {
  cartCount.value = newCart.reduce((a, b) => a + b.qty, 0)
}, { deep: true })
const isLogged = computed(() => !!store.user && store.user.role !== 'guest')
const isAdmin = computed(() => store.user && store.user.role === 'admin')
const userPhoto = computed(() => store.user?.photo)
const defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM5Q0E0QUYiLz4KPHBhdGggZD0iTTIwIDIwQzIyLjc2MTQgMjAgMjUgMTcuNzYxNCAyNSAxNUMyNSAxMi4yMzg2IDIyLjc2MTQgMTAgMjAgMTBDMTcuMjM4NiAxMCAxNSAxMi4yMzg2IDE1IDE1QzE1IDE3Ljc2MTQgMTcgMjAgMjBaIiBmaWxsPSIjRjNGNEY2Ii8+Cjwvc3ZnPgo='

const filteredMenuItems = computed(() => {
  return menuItems.filter(item => item.name !== 'Admin' || isAdmin.value)
})

function logout() {
  store.logout()
  router.push('/')
}

function goToProfile() {
  router.push('/profile')
}

function isActive(path) {
  return route.path === path
}
</script>

<style scoped>
@keyframes slide-down {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-slide-down {
  animation: slide-down 0.3s ease forwards;
}

/* Add any additional styling if needed */
</style>
