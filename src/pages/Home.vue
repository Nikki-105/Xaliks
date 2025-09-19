<template>
  <Carousel />
  <h2 class="text-2xl font-bold mt-8 mb-2">Popular Picks</h2>
  <div class="grid-auto">
    <ProductCard v-for="p in popular" :key="p.id" :p="p" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/app'
import ProductCard from '../components/ProductCard.vue'
import Carousel from '../components/Carousel.vue'

const store = useAppStore()
const popular = computed(() => [...store.products].sort((a, b) => b.rating - a.rating))
</script>
