<template>
    <PageLayout>
      <h1 class="text-2xl font-bold mb-6">Manage Addresses</h1>
      <div v-if="addresses.length > 0" class="space-y-4">
        <div
          v-for="(address, index) in addresses"
          :key="index"
          class="p-4 border rounded cursor-pointer"
          :class="{
            'border-2 border-blue-600 bg-blue-50 dark:bg-blue-900': selectedAddressIndex === index,
            'border-gray-300 dark:border-slate-700': selectedAddressIndex !== index
          }"
        >
          <div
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
          <div class="flex gap-2 mt-2">
            <button @click="startEditAddress(index)" class="btn btn-sm btn-outline">Edit</button>
            <button @click="deleteAddress(index)" class="btn btn-sm btn-danger">Delete</button>
          </div>
        </div>
      </div>
      <div v-else>
        <p>No addresses found. Please add an address in your profile.</p>
        <router-link to="/profile" class="btn btn-primary mt-4 inline-block">Go to Profile</router-link>
      </div>
    </PageLayout>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAppStore } from '../stores/app'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()

const addresses = computed(() => store.user?.addresses || [])
const selectedAddressIndex = ref(-1)

// Initialize selectedAddressIndex with default address index from store
function updateSelectedAddressIndex() {
  if (store.defaultAddress) {
    const defaultIndex = addresses.value.findIndex(addr => addr.id === store.defaultAddress.id)
    selectedAddressIndex.value = defaultIndex !== -1 ? defaultIndex : -1
  } else {
    selectedAddressIndex.value = -1
  }
}

updateSelectedAddressIndex()

// Watch for changes in addresses or defaultAddress to update selectedAddressIndex accordingly
watch([addresses, () => store.defaultAddress], () => {
  updateSelectedAddressIndex()
})

function setAsDefault() {
  if (selectedAddressIndex.value !== -1) {
    const addr = addresses.value[selectedAddressIndex.value]
    store.setDefaultAddress(addr)
    store.showToast('Default address updated')
  }
}

function selectAddress(index) {
  selectedAddressIndex.value = index
  const selectedAddress = addresses.value[index]
  store.setDefaultAddress(selectedAddress)
  store.showToast('Default address updated')
}

function startEditAddress(index) {
  router.push({ path: '/profile', query: { editAddress: index } })
}

function deleteAddress(index) {
  if (confirm('Delete this address?')) {
    store.deleteAddress(index)
  }
}
</script>
