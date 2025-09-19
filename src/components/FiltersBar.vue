<template>
  <div class="card p-3 mb-3">
    <div class="grid gap-2 sm:grid-cols-2 md:grid-cols-6">
      <div class="md:col-span-2">
        <label for="search-input" class="block text-sm font-medium mb-1">Search</label>
        <div class="relative">
          <input id="search-input" v-model="local.q" @keydown.enter="applyFilters" placeholder="Search products..." class="input w-full pr-10">
          <button @click="applyFilters" class="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </button>
        </div>
      </div>
      <div>
        <label for="category-select" class="block text-sm font-medium mb-1">Category</label>
        <select id="category-select" v-model="local.cat" class="input w-full">
          <option value="">All Categories</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
      <div>
        <label for="sort-select" class="block text-sm font-medium mb-1">Sort By</label>
        <select id="sort-select" v-model="local.sort" class="input w-full">
          <option value="pop">Popular</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>
      <div>
        <label for="min-price" class="block text-sm font-medium mb-1">Min Price</label>
        <input id="min-price" type="number" v-model.number="local.min" min="0" class="input w-full" placeholder="Min ₹">
      </div>
      <div>
        <label for="max-price" class="block text-sm font-medium mb-1">Max Price</label>
        <input id="max-price" type="number" v-model.number="local.max" min="0" class="input w-full" placeholder="Max ₹">
      </div>
    </div>
    <div class="mt-2 flex gap-2">
      <button class="btn btn-primary" @click="applyFilters">Apply Filters</button>
      <button class="btn btn-ghost" @click="$emit('reset')">Reset</button>
    </div>
  </div>
</template>
<script setup>
import { reactive, watch } from 'vue'
const props = defineProps({
  modelValue: Object,
  categories: { type:Array, default:()=>['Minimal','Abstract','Vintage','Quotes','Streetwear'] }
})
const emit = defineEmits(['update:modelValue','reset'])
const local = reactive({...props.modelValue})

// Watch for changes in props to sync local state
watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    Object.assign(local, newVal)
  }
}, { deep: true })

// Function to apply filters
const applyFilters = () => emit('update:modelValue', { ...local })
</script>
