<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">All Products</h1>
      <p class="text-sm text-gray-600 dark:text-gray-400 mt-2 sm:mt-0">{{ filtered.length }} of {{ store.products.length }} products</p>
    </div>

    <FiltersBar :modelValue="filters" :categories="categories" @update:modelValue="onUpdateFilters" @reset="reset" class="mb-6" />

    <div v-if="store.products.length === 0" class="card p-8 text-center">
      <p class="text-gray-600 dark:text-gray-400">Loading products...</p>
    </div>
    <div v-else-if="!paged.length" class="card p-8 text-center">
      <p class="text-gray-600 dark:text-gray-400 mb-4">No products match your current filters.</p>
      <button class="btn btn-primary" @click="reset">Reset Filters</button>
    </div>
    <div v-else>
      <div class="grid-auto mb-8">
        <ProductCard v-for="p in paged" :key="p.id" :p="p" />
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 sm:mb-0">
          Showing {{ (page-1)*per + 1 }} to {{ Math.min(page*per, filtered.length) }} of {{ filtered.length }} products
        </p>
        <div class="flex justify-center gap-2" v-if="pages > 1">
          <button class="btn btn-ghost" :disabled="page===1" @click="page--">Prev</button>
          <button v-if="page > 3" class="btn btn-ghost" @click="page=1">1</button>
          <button v-if="page > 4" class="btn btn-ghost" disabled>...</button>
          <button v-for="n in visiblePages" :key="n" class="btn btn-ghost" :class="{'btn-primary': page===n}" @click="page=n">{{ n }}</button>
          <button v-if="page < pages - 3" class="btn btn-ghost" disabled>...</button>
          <button v-if="page < pages - 2" class="btn btn-ghost" @click="page=pages">{{ pages }}</button>
          <button class="btn btn-ghost" :disabled="page===pages" @click="page++">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive, computed, ref, watch } from 'vue'
import { useAppStore } from '../stores/app'
import ProductCard from '../components/ProductCard.vue'
import FiltersBar from '../components/FiltersBar.vue'
const store = useAppStore()

const filters = reactive({ q:'', cat:'', sort:'pop', min:0, max:5000 })
const categories = computed(() => [...new Set(store.products.map(p => p.category))])
const filtered = computed(()=>{
  let arr = store.products.slice()
  if(filters.q) arr = arr.filter(p=> p.title.toLowerCase().includes(filters.q.toLowerCase()))
  if(filters.cat) arr = arr.filter(p=> p.category===filters.cat)
  arr = arr.filter(p=> p.price>=filters.min && p.price<=filters.max)
  if(filters.sort==='price-asc') arr.sort((a,b)=>a.price-b.price)
  if(filters.sort==='price-desc') arr.sort((a,b)=>b.price-a.price)
  if(filters.sort==='pop') arr.sort((a,b)=>b.rating-a.rating)
  return arr
})

const page = ref(1)
const per = 8
const pages = computed(()=> Math.max(1, Math.ceil(filtered.value.length / per)))
const paged = computed(()=> filtered.value.slice((page.value-1)*per, (page.value-1)*per + per) )
const visiblePages = computed(() => {
  const start = Math.max(1, page.value - 2)
  const end = Math.min(pages.value, page.value + 2)
  return Array.from({length: end - start + 1}, (_, i) => start + i)
})
watch(filtered, ()=> page.value = 1)

function reset(){ Object.assign(filters, { q:'', cat:'', sort:'pop', min:0, max:5000 }) }

function onUpdateFilters(newFilters) {
  Object.assign(filters, newFilters)
}
</script>
