<template>
  <section v-if="p">
    <nav class="text-sm text-slate-400 mb-2">
      <RouterLink to="/" class="hover:underline">Home</RouterLink> / 
      <RouterLink to="/products" class="hover:underline">Products</RouterLink> / 
      <span class="text-slate-300">{{ p.title }}</span>
    </nav>

    <div class="grid md:grid-cols-2 gap-6">
      <img :src="p.thumb" :alt="p.title" class="rounded-2xl border border-slate-800 shadow-soft max-h-[520px] object-cover">
      <div>
        <h2 class="text-2xl font-bold mb-1">{{ p.title }}</h2>
        <div class="flex items-center justify-between">
          <div class="text-xl font-extrabold">₹{{ p.price.toLocaleString('en-IN') }} <span class="text-sm text-slate-400 line-through">₹{{ p.mrp.toLocaleString('en-IN') }}</span></div>
          <div class="text-sm">⭐ {{ p.rating }} · {{ p.stock }} in stock</div>
        </div>
        <p class="text-slate-300 mt-2">{{ p.description }}</p>

        <div class="grid grid-cols-3 gap-3 mt-3">
          <div>
            <label class="text-xs text-slate-400">Size</label>
            <select v-model="size" class="input mt-1">
              <option v-for="s in p.sizes" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <div>
            <label class="text-xs text-slate-400">Color</label>
            <select v-model="color" class="input mt-1">
              <option value="Default">Default</option>
              <option v-for="c in (p.colors||[])" :key="c" :value="c">{{ c }}</option>
            </select>
          </div>
          <div>
            <label class="text-xs text-slate-400">Qty</label>
            <div class="flex items-center gap-2 mt-1">
              <button class="btn btn-ghost px-3" @click="qty = Math.max(1, qty-1)">–</button>
              <span class="w-8 text-center">{{ qty }}</span>
              <button class="btn btn-ghost px-3" @click="qty++">+</button>
            </div>
          </div>
        </div>

        <div class="flex gap-2 mt-3">
          <button class="btn btn-primary flex-1" @click="add">Add to Cart</button>
          <button class="btn btn-ghost" @click="toggleWish">{{ wished? '♥ In Wishlist' : '♡ Wishlist' }}</button>
          <button class="btn btn-ghost" @click="toggleCompare">{{ compared? '✓ Compared' : '⇄ Compare' }}</button>
        </div>

        <div class="mt-3">
          <span class="tag" v-for="t in p.tags" :key="t">{{ t }}</span>
        </div>
      </div>
    </div>

    <hr class="my-6 border-slate-800">

    <h3 class="text-xl font-bold mb-2">Reviews</h3>
    <form class="card p-3 mb-3" @submit.prevent="submitReview">
      <div class="grid md:grid-cols-4 gap-2">
        <select v-model.number="stars" class="input">
          <option :value="5">★★★★★</option>
          <option :value="4">★★★★☆</option>
          <option :value="3">★★★☆☆</option>
          <option :value="2">★★☆☆☆</option>
          <option :value="1">★☆☆☆☆</option>
        </select>
        <input v-model="comment" class="input md:col-span-3" placeholder="Write your review..." />
      </div>
      <div class="mt-2">
        <button class="btn btn-primary">Submit Review</button>
      </div>
    </form>

    <div v-if="revList.length===0" class="card p-3 text-slate-300">No reviews yet.</div>
    <div v-else class="space-y-2">
      <div v-for="r in revList" :key="r.id" class="card p-3">
        <div class="flex items-center justify-between">
          <div class="font-semibold">User {{ r.userId }}</div>
          <div class="text-sm text-amber-300">{{ '★'.repeat(r.stars) + '☆'.repeat(5-r.stars) }}</div>
        </div>
        <div class="text-slate-300">{{ r.comment }}</div>
        <div class="text-xs text-slate-500">{{ new Date(r.createdAt).toLocaleString() }}</div>
      </div>
    </div>
  </section>
  <section v-else>
    <div class="card p-4">Product not found.</div>
  </section>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../stores/app'
const store = useAppStore()
const route = useRoute()
const p = store.productById(route.params.id)
const size = ref(p?.sizes?.[0] || 'M')
const color = ref(p?.colors?.[0] || 'Default')
const qty = ref(1)
const wished = computed(()=> p && store.wishlist.includes(p.id) )
const compared = computed(()=> p && store.compare.includes(p.id) )
const stars = ref(5)
const comment = ref('')
const revList = computed(()=> store.reviews[p?.id] || [])
function toggleWish(){ if(p) store.toggleWish(p.id) }
function toggleCompare(){ if(p) store.toggleCompare(p.id) }
function add(){ if(!p) return; store.addToCart({id:p.id, size:size.value, color:color.value, qty:qty.value}) }
function submitReview(){ try{ store.addReview(p.id, {stars: stars.value, comment: comment.value}); comment.value='' }catch(e){ alert(e.message) } }
</script>
