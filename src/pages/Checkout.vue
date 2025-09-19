<template>
  <PageLayout>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Billing Address -->
      <div>
        <h2 class="text-xl font-bold mb-4">Billing Address</h2>
        <div v-if="defaultAddress" class="p-4 border rounded mb-4 bg-blue-50 dark:bg-blue-900 border-blue-600 cursor-pointer" @click="goToAddress">
          <div class="font-semibold">{{ defaultAddress.name }}</div>
          <div>{{ defaultAddress.street }}, {{ defaultAddress.city }}, {{ defaultAddress.state }} {{ defaultAddress.zip }}</div>
          <div>{{ defaultAddress.country }}</div>
          <div class="text-sm text-gray-600 dark:text-gray-400">Phone: {{ defaultAddress.phone || '-' }}</div>
          <div class="mt-2 text-blue-700 dark:text-blue-300 font-semibold">Click to change address</div>
        </div>
        <button
          @click="goToAddress"
          class="mb-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Manage Addresses
        </button>
        <div v-if="savedAddresses.length > 0" class="space-y-4">
          <div
            v-for="(address, index) in savedAddresses"
            :key="index"
            class="p-4 border rounded cursor-pointer"
            :class="{
              'border-blue-600 bg-blue-50 dark:bg-blue-900': selectedAddressIndex === index,
              'border-gray-300 dark:border-slate-700': selectedAddressIndex !== index
            }"
            @click="selectAddress(index)"
          >
            <div class="font-semibold">{{ address.name }}</div>
            <div>{{ address.street }}, {{ address.city }}, {{ address.state }} {{ address.zip }}</div>
            <div>{{ address.country }}</div>
            <div class="text-sm text-gray-600 dark:text-gray-400">Phone: {{ address.phone || '-' }}</div>
          </div>
        </div>
        <div v-else>
          <p>No saved addresses found. Please add an address in your profile.</p>
          <router-link to="/profile" class="btn btn-primary mt-4 inline-block">Go to Profile</router-link>
        </div>
      </div>

      <!-- Order Summary -->
      <div>
        <h2 class="text-xl font-bold mb-4">ORDER SUMMARY</h2>
        <div class="space-y-2 text-sm text-gray-900 dark:text-gray-100">
          <div class="flex justify-between">
            <span>Neon Pop Shirt x 7</span>
            <span>₹4893</span>
          </div>
          <hr class="my-3 border-gray-300 dark:border-slate-700" />
          <div class="flex justify-between">
            <span>Total</span>
            <span>₹4893</span>
          </div>
          <div class="flex justify-between">
            <span>Tax</span>
            <span>5%</span>
          </div>
          <div class="flex justify-between">
            <span>Subtotal</span>
            <span>₹5137.65</span>
          </div>
          <div class="flex justify-between">
            <span>Discount</span>
            <span>₹0</span>
          </div>
          <hr class="my-2" />
          <div class="flex justify-between font-bold text-lg">
            <span>Final Billing</span>
            <span>₹5137.65</span>
          </div>
        </div>

        <!-- Payment Method -->
        <div class="mt-8">
          <h3 class="text-lg font-semibold mb-4">Choose Payment Method</h3>
          <div class="space-y-4">
            <label
              v-for="method in paymentMethods"
              :key="method.value"
              class="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800"
            >
              <input
                type="radio"
                name="payment"
                :value="method.value"
                v-model="selectedPaymentMethod"
                class="form-radio"
              />
              <span>{{ method.label }}</span>
            </label>
          </div>
        </div>

        <div class="mt-8 text-right">
          <button
            @click="proceedToPay"
            class="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800 transition"
          >
            Proceed to Pay
          </button>
        </div>
      </div>
    </div>
  </PageLayout>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAppStore } from '../stores/app'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()

const savedAddresses = computed(() => store.user?.addresses || [])
const defaultAddress = computed(() => store.defaultAddress)
const selectedAddressIndex = ref(0)

watch(selectedAddressIndex, (newIndex) => {
  if (newIndex !== -1) {
    const addr = savedAddresses.value[newIndex]
    store.setDefaultAddress(addr)
    store.showToast('Default address updated')
  }
})
const selectedPaymentMethod = ref('Card')

const paymentMethods = [
  { label: 'UPI (Google Pay, PhonePe, Paytm)', value: 'UPI' },
  { label: 'Credit / Debit Card', value: 'Card' },
  { label: 'Wallet (Amazon Pay, Mobikwik)', value: 'Wallet' },
  { label: 'Cash on Delivery', value: 'COD' }
]

function selectAddress(index) {
  selectedAddressIndex.value = index
}

function goToAddress() {
  router.push('/address')
}

function proceedToPay() {
  if (!defaultAddress.value) {
    alert('No default address selected.')
    return
  }
  try {
    const order = store.placeOrder({ address: defaultAddress.value, method: selectedPaymentMethod.value })
    alert('Order placed successfully! Order ID: ' + order.id)
    router.push('/orders')
  } catch (e) {
    alert(e.message)
  }
}
</script>
