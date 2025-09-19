<template>
  <section>
    <h2 class="text-2xl font-bold">Your Cart</h2>
    <div v-if="!lines.length" class="card p-4">Your cart is empty.</div>
    <div v-else class="grid md:grid-cols-3 gap-4">
      <div class="md:col-span-2 space-y-3">
        <div v-for="(l,i) in lines" :key="i" class="card p-3 flex gap-3 items-center">
          <img :src="l.thumb" class="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-slate-800">
          <div class="flex-1">
            <div class="font-semibold">{{ l.title }}</div>
            <div class="text-sm text-slate-400">Size: {{ l.size }} · Color: {{ l.color }}</div>
            <div class="flex items-center gap-2 mt-1">
              <button class="btn btn-ghost px-3" @click="dec(i)">–</button>
              <span class="w-8 text-center">{{ l.qty }}</span>
              <button class="btn btn-ghost px-3" @click="inc(i)">+</button>
              <button class="btn btn-ghost px-3 text-amber-300" @click="del(i)">Remove</button>
            </div>
          </div>
          <div class="font-bold">₹{{ l.subtotal.toLocaleString('en-IN') }}</div>
        </div>
      </div>
      <div class="card p-3 space-y-2">
        <h3 class="font-semibold text-lg">Summary</h3>
        <div class="flex justify-between"><span>Subtotal</span><span>₹{{ subtotal.toLocaleString('en-IN') }}</span></div>
        <div class="flex justify-between"><span>Shipping</span><span>{{ shipping? '₹'+shipping.toLocaleString('en-IN'): 'Free' }}</span></div>
        <div class="flex justify-between"><span>Tax (5%)</span><span>₹{{ tax.toLocaleString('en-IN') }}</span></div>
        <div v-if="store._coupon" class="flex justify-between text-emerald-400"><span>Coupon</span><span>-₹{{ discount.toLocaleString('en-IN') }}</span></div>
        <div class="flex justify-between font-bold border-t border-slate-800 pt-2"><span>Total</span><span>₹{{ grandTotal.toLocaleString('en-IN') }}</span></div>
        <form class="flex gap-2" @submit.prevent="apply">
          <input v-model="code" class="input" placeholder="Coupon code">
          <button class="btn btn-ghost">Apply</button>
          <button v-if="store._coupon" type="button" class="btn btn-ghost" @click="clear">Clear</button>
        </form>
        <RouterLink to="/checkout" class="btn btn-primary w-full text-center mt-2">Proceed to Checkout</RouterLink>
      </div>
    </div>
  </section>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useAppStore } from '../stores/app'
const store = useAppStore()
const lines = computed(() => store.cartLines)
const subtotal = computed(() => store.subtotal)
const shipping = computed(() => store.shipping)
const tax = computed(() => store.tax)
const grandTotal = computed(() => store.grandTotal)
const discount = computed(() => store.discount)
const code = ref('WELCOME10')
function inc(i){ store.setCartQty(i, store.cart[i].qty+1) }
function dec(i){ store.setCartQty(i, store.cart[i].qty-1) }
function del(i){ store.removeCart(i) }
function apply(){ try{ store.applyCoupon(code.value) }catch(e){ alert(e.message) } }
function clear(){ store.clearCoupon() }
</script>

