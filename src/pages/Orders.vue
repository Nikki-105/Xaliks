<template>
  <section class="max-w-5xl mx-auto px-4">
    <h2 class="text-2xl font-bold">My Orders</h2>
    <div v-if="!orders.length" class="card p-4">No orders yet.</div>
    <div v-for="o in orders" :key="o.id" class="card p-3 space-y-2 mt-3 flex-grow">
      <div class="flex justify-between">
        <div><strong>{{ o.id }}</strong> · <span class="text-slate-400 text-sm">{{ new Date(o.createdAt).toLocaleString() }}</span></div>
        <div><span class="tag">{{ o.status }}</span></div>
      </div>
      <div class="flex flex-wrap gap-1">
        <div v-for="(l,i) in o.items" :key="i" class="tag">{{ l.qty }} × {{ productTitle(l.id) }} ({{ l.size }}, {{ l.color }})</div>
      </div>
      <div class="flex justify-between border-t border-slate-800 pt-2"><div>Total</div><div class="font-bold">₹{{ o.amount.toLocaleString('en-IN') }}</div></div>
      <details class="text-sm">
        <summary class="cursor-pointer">Shipping Address</summary>
        <p class="text-xs text-black">Name: {{ o.address.name || '-' }}</p>
        <p class="text-xs text-black">Phone: {{ o.address.phone || '-' }}</p>
        <p class="text-xs text-black">Street: {{ o.address.street || '-' }}</p>
        <p class="text-xs text-black">City: {{ o.address.city || '-' }}</p>
        <p class="text-xs text-black">State: {{ o.address.state || '-' }}</p>
        <p class="text-xs text-black">Zip: {{ o.address.zip || '-' }}</p>
        <p class="text-xs text-black">Country: {{ o.address.country || '-' }}</p>
      </details>
      <div>
        <div class="text-xs text-slate-400">Timeline</div>
        <ul class="list-disc ml-6 text-sm">
          <li v-for="t in (o.timeline||[])" :key="t.ts">{{ new Date(t.ts).toLocaleString() }} — {{ t.text }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
<script setup>
import { useAppStore } from '../stores/app'
const store = useAppStore()
const orders = store.myOrders
function productTitle(id){ return store.products.find(p=>p.id===id)?.title || id }
</script>
