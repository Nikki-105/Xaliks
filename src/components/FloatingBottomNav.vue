<template>
  <nav
    ref="navRef"
    class="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95vw] max-w-md h-20 bg-black dark:bg-gray-900 rounded-full shadow-lg flex justify-between items-center px-6 md:hidden"
    role="navigation"
    aria-label="Bottom Navigation"
  >
    <!-- Indicator -->
    <div
      class="absolute top-1/2 left-0 z-20 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center transition-transform duration-300 ease-in-out shadow-lg"
      :style="{ transform: `translateY(-50%) translateX(${indicatorPosition}px)` }"
      aria-hidden="true"
    >
      <i :class="activeIcon" class="text-4xl text-black"></i>
    </div>

    <!-- Nav Buttons -->
    <RouterLink
      v-for="(item, index) in navItems"
      :key="item.to"
      :to="item.to"
      class="flex-1 text-center relative group hover:scale-105 transition-transform duration-200 outline-none"
      @click="setActive(index)"
      :aria-current="index === activeIndex ? 'page' : undefined"
      tabindex="0"
    >
      <i :class="item.icon" class="text-3xl text-yellow-400 transition-opacity duration-200 group-hover:opacity-80"></i>
    </RouterLink>
  </nav>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

// Router instance
const route = useRoute()

// State
const navRef = ref(null)
const navWidth = ref(0)
const activeIndex = ref(0)

// Navigation items
const navItems = [
  { to: '/', icon: 'fas fa-home' },
  { to: '/products', icon: 'fas fa-tshirt' },
  { to: '/compare', icon: 'fas fa-balance-scale' },
  { to: '/wishlist', icon: 'fas fa-heart' }
]

// Computed active icon
const activeIcon = computed(() => navItems[activeIndex.value].icon)

// Compute indicator position dynamically
const indicatorPosition = computed(() => {
  if (!navRef.value || navWidth.value === 0) return 0
  const buttonCount = navItems.length
  const buttonWidth = navWidth.value / buttonCount
  return buttonWidth * activeIndex.value + buttonWidth / 2 - 32 // center the indicator
})

// Update nav width on mount and resize
const updateNavWidth = () => {
  if (navRef.value) {
    navWidth.value = navRef.value.offsetWidth
  }
}

// Set active index on click
const setActive = (index) => {
  activeIndex.value = index
}

// Watch for route changes to sync the indicator
watch(
  () => route.path,
  (newPath) => {
    const idx = navItems.findIndex(item => item.to === newPath)
    if (idx !== -1 && idx !== activeIndex.value) {
      activeIndex.value = idx
    }
  },
  { immediate: true }
)

// Lifecycle hooks
onMounted(() => {
  nextTick(() => updateNavWidth())
  window.addEventListener('resize', updateNavWidth)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateNavWidth)
})
</script>

<style scoped>
nav {
  backdrop-filter: blur(10px);
}
nav > div {
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
}
</style>
