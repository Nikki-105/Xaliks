<template>
  <section>
    <h2 class="text-2xl font-bold">Compare</h2>
    <div v-if="items.length===0" class="card p-4">Add items to compare from product pages.</div>
    <div v-else class="overflow-auto">
      <table class="min-w-[640px] w-full">
        <thead><tr class="text-left text-slate-400">
          <th class="p-2">Product</th><th class="p-2">Price</th><th class="p-2">Rating</th><th class="p-2">Stock</th><th class="p-2">Tags</th>
        </tr></thead>
        <tbody>
          <tr v-for="p in items" :key="p.id" class="border-t border-slate-800">
            <td class="p-2 flex items-center gap-2"><img :src="p.thumb" class="w-12 h-12 rounded-lg object-cover border border-slate-800"><RouterLink :to="`/product/${p.id}`" class="hover:underline">{{ p.title }}</RouterLink></td>
            <td class="p-2">₹{{ p.price.toLocaleString('en-IN') }}</td>
            <td class="p-2">⭐ {{ p.rating }}</td>
            <td class="p-2">{{ p.stock }}</td>
            <td class="p-2">{{ (p.tags||[]).join(', ') }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/app'
const store = useAppStore()
const items = computed(()=> store.products.filter(p=> store.compare.includes(p.id)) )
</script>
