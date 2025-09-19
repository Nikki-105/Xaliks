<template>
  <section>
    <h2 class="text-2xl font-bold">Wishlist</h2>
    <div class="grid-auto mt-3">
      <ProductCard v-for="p in wished" :key="p.id" :p="p" />
    </div>
  </section>
</template>
<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/app'
import ProductCard from '../components/ProductCard.vue'
const store = useAppStore()
const wished = computed(()=> store.products.filter(p=> store.wishlist.includes(p.id)) )
</script>
