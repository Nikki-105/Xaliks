<template>
  <div class="card overflow-hidden transition-all duration-300 hover:shadow-2xl">
    <RouterLink :to="`/product/${p.id}`">
    <img class="w-full h-32 sm:h-40 md:h-48 object-cover transition-transform duration-300 hover:scale-105" :src="p.thumb" :alt="p.title">
    </RouterLink>
    <div class="p-3 space-y-2">
      <div class="flex items-start justify-between gap-2">
        <h3 class="font-semibold transition-colors duration-200 hover:text-blue-600">{{ p.title }}</h3>
        <button class="btn btn-ghost px-2 py-1 transition-all duration-200 hover:scale-110" @click="toggleWish" :aria-label="wished? 'Remove from wishlist' : 'Add to wishlist'">
          <FontAwesomeIcon :icon="wished ? 'fa-solid fa-heart' : 'fa-regular fa-heart'" class="w-4 h-4" />
        </button>
      </div>
      <div class="flex items-center justify-between">
        <div class="font-bold">₹{{ p.price.toLocaleString('en-IN') }} <span class="text-xs text-slate-400 line-through">₹{{ p.mrp.toLocaleString('en-IN') }}</span></div>
        <div class="text-xs flex items-center gap-1">
          <FontAwesomeIcon icon="fa-solid fa-star" class="w-3 h-3 text-yellow-400" />
          {{ p.rating }}
        </div>
      </div>
      <div class="truncate">
        <span class="tag">{{ p.category }}</span>
        <span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span>
      </div>
      <div class="flex gap-2 pt-1">
        <RouterLink :to="`/product/${p.id}`" class="btn btn-ghost flex-1 transition-all duration-200 hover:bg-blue-50 dark:hover:bg-slate-700">View</RouterLink>
        <button class="btn btn-primary flex-1 transition-all duration-200 hover:shadow-lg" @click="addToCart">Add</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/app'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const props = defineProps({ p: { type:Object, required:true } })
const store = useAppStore()
const wished = computed(()=> store.wishlist.includes(props.p.id))
function toggleWish(){ store.toggleWish(props.p.id) }
function addToCart(){
  store.addToCart({id:props.p.id, size:'M', color:(props.p.colors?.[0]||'Default'), qty:1})
}
</script>
