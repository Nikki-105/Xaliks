<template>
  <div class="min-h-screen flex flex-col">
    <Nav />
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 min-h-screen">
      <RouterView />
    </main>
    <FloatingBottomNav />
    <Footer />
    <Toast />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from './stores/app'
import Nav from './components/Nav.vue'
import Footer from './components/Footer.vue'
import Toast from './components/Toast.vue'
import FloatingBottomNav from './components/FloatingBottomNav.vue'

const store = useAppStore()
const router = useRouter()
const open = ref(false)
const cartCount = computed(() => store.cart.reduce((a,b)=>a+b.qty,0))
const isLogged = computed(() => !!store.user && store.user.role !== 'guest')
const isAdmin = computed(() => store.user && store.user.role === 'admin')
const userLabel = computed(() => store.user?.name || 'Profile')

function logout(){
  store.logout()
  router.push('/')
}
</script>
