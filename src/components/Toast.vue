<template>
  <div v-if="store.toast.show" class="fixed top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-opacity">
    {{ store.toast.message }}
  </div>
</template>

<script setup>
import { useAppStore } from '../stores/app'
const store = useAppStore()
</script>

<style scoped>
/* Add any additional styling if needed */
</style>
