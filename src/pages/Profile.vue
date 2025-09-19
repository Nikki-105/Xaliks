<template>
  <section class="max-w-5xl mx-auto px-4">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
      <h2 class="text-2xl md:text-3xl font-bold">Profile</h2>
      <ThemeToggle />
    </div>

    <!-- User Details -->
    <div class="card p-3 md:p-4 mt-2">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
        <h3 class="text-lg md:text-xl font-semibold">User Details</h3>
        <button v-if="!editingUser" @click="startEditUser" class="btn btn-sm btn-outline w-full sm:w-auto">Edit</button>
        <button @click="logout" class="btn btn-sm btn-outline w-full sm:w-auto">Logout</button>
      </div>
      <div v-if="!editingUser" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">Photo</div>
          <img v-if="store.user.photo" :src="store.user.photo" class="w-12 h-12 rounded-full flex-shrink-0" />
          <div v-else class="font-semibold">-</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">Name</div>
          <div class="font-semibold truncate">{{ store.user.name }}</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">Email</div>
          <div class="font-semibold truncate">{{ store.user.email || '-' }}</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">Phone</div>
          <div class="font-semibold">{{ store.user.phone || '-' }}</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">Role</div>
          <div class="font-semibold">{{ store.user.role }}</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">User ID</div>
          <div class="font-semibold truncate">{{ store.user.id }}</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">Created</div>
          <div class="font-semibold text-sm">{{ store.user.createdAt ? new Date(store.user.createdAt).toLocaleDateString() : '-' }}</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-slate-400 text-sm min-w-0 flex-shrink-0">Updated</div>
          <div class="font-semibold text-sm">{{ store.user.updatedAt ? new Date(store.user.updatedAt).toLocaleDateString() : '-' }}</div>
        </div>
      </div>
      <form v-else @submit.prevent="saveUser" class="space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div>
            <label class="block text-sm font-medium mb-1">Name</label>
            <input v-model="userForm.name" type="text" class="input" required>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input v-model="userForm.email" type="email" class="input" required>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Phone</label>
            <input v-model="userForm.phone" type="tel" class="input">
          </div>
          <div class="sm:col-span-2 lg:col-span-3">
            <label class="block text-sm font-medium mb-1">Photo</label>
            <input type="file" @change="onPhotoChange" accept="image/*" class="input">
            <img v-if="userForm.photo" :src="userForm.photo" class="w-12 h-12 rounded-full mt-2 inline-block" />
            <div v-if="cropping" class="mt-3">
              <VueCropper ref="cropperRef" :src="cropSrc" :options="cropOptions" />
              <div class="flex flex-col sm:flex-row gap-2 mt-2">
                <button @click="cropImage" class="btn btn-primary">Crop</button>
                <button @click="cancelCrop" class="btn btn-outline">Cancel</button>
              </div>
            </div>
          </div>
        </div>
        <div class="flex flex-col sm:flex-row gap-2">
          <button type="submit" class="btn btn-primary w-full sm:w-auto">Save</button>
          <button type="button" @click="cancelEditUser" class="btn btn-outline w-full sm:w-auto">Cancel</button>
        </div>
      </form>
    </div>

    <!-- Addresses -->

    <div class="mt-4">

      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
        <h3 class="text-lg md:text-xl font-semibold">Addresses</h3>
        <button @click="startAddAddress" class="btn btn-sm btn-primary w-full sm:w-auto">Add Address</button>
      </div>

        <div class="p-4 border rounded mb-4 bg-blue-50 dark:bg-blue-900 border-blue-600">
          <div v-if="store.defaultAddress && store.user.addresses && store.user.addresses.length > 0" class="space-y-2">
            <div class="card p-3 md:p-4">
              <div class="font-semibold flex items-center gap-2">
                <span class="truncate">{{ store.defaultAddress.name }}</span>
                <span class="text-xs text-white bg-blue-500 px-1 rounded flex-shrink-0">Default</span>
              </div>
              <div class="text-sm truncate">{{ store.defaultAddress.street }}, {{ store.defaultAddress.city }}, {{ store.defaultAddress.state }} {{ store.defaultAddress.zip }}</div>
              <div class="text-sm truncate">{{ store.defaultAddress.country }}</div>
              <div class="text-sm text-slate-500">Phone: {{ store.defaultAddress.phone || '-' }}</div>
            </div>
          </div>
          <div v-else>
            <div class="text-gray-600 dark:text-gray-400">No addresses added yet.</div>
          </div>
          <div v-if="store.user.addresses && store.user.addresses.length > 0" class="mt-2 text-blue-700 dark:text-blue-300 font-semibold">
            <router-link to="/address">Click to change address</router-link>
          </div>
        </div>
      <div v-if="editingAddress !== null" class="card p-3 md:p-4 mb-3">
        <h4 class="font-semibold mb-3">{{ editingAddress === 'add' ? 'Add Address' : 'Edit Address' }}</h4>
        <form @submit.prevent="saveAddress" class="space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label class="block text-sm font-medium mb-1">Name</label>
              <input v-model="addressForm.name" type="text" class="input" required>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Phone</label>
              <input v-model="addressForm.phone" type="tel" class="input">
            </div>
            <div class="sm:col-span-2 lg:col-span-3">
              <label class="block text-sm font-medium mb-1">Street</label>
              <input v-model="addressForm.street" type="text" class="input" required>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">City</label>
              <input v-model="addressForm.city" type="text" class="input" required>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">State</label>
              <input v-model="addressForm.state" type="text" class="input" required>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Zip</label>
              <input v-model="addressForm.zip" type="text" class="input" required>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Country</label>
              <input v-model="addressForm.country" type="text" class="input" required>
            </div>
            <div class="flex items-center">
              <label class="block text-sm font-medium mr-2">Default</label>
              <input v-model="addressForm.isDefault" type="checkbox">
            </div>
          </div>
          <div class="flex flex-col sm:flex-row gap-2">
            <button type="submit" class="btn btn-primary w-full sm:w-auto">Save</button>
            <button type="button" @click="cancelAddress" class="btn btn-outline w-full sm:w-auto">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <section class="mt-4">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
        <h3 class="text-xl md:text-2xl font-bold">Past Orders</h3>
        <router-link to="/orders" class="btn btn-primary w-full sm:w-auto text-center">View past Orders</router-link>
      </div>

      <div v-if="!store.myOrders.length" class="card p-3 md:p-4 mt-2">No orders yet.</div>

    </section>
    <section class="mt-4">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
        <h3 class="text-xl md:text-2xl font-bold w-4">Wishlist</h3>
        <router-link to="/wishlist" class="btn btn-primary w-full sm:w-auto text-center">Go to wishlist</router-link>

      </div>
            <div v-if="!store.wishlist.length" class="card p-3 md:p-4 mt-2">No items yet.</div>

    </section>
    <section v-if="isAdmin" class="mt-4">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
        <h3 class="text-xl md:text-2xl font-bold">Admin Dashboard</h3>
        <router-link to="/admin" class="btn btn-primary w-full sm:w-auto text-center">Go to Admin Dashboard</router-link>
      </div>
      <div class="card p-3 md:p-4 mt-2">
        <p class="text-gray-600 dark:text-gray-400">Manage products, orders, and users from the admin dashboard.</p>
      </div>
    </section>
  </section>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '../stores/app'
import ThemeToggle from '../components/ThemeToggle.vue'
import VueCropper from 'vue-cropperjs'
import 'cropperjs/dist/cropper.css'

const store = useAppStore()
const router = useRouter()
const route = useRoute()

const isAdmin = computed(() => store.user && store.user.role === 'admin')

const editingUser = ref(false)
const userForm = ref({ name: '', email: '', phone: '', photo: '' })

const editingAddress = ref(null)
const addressForm = ref({ name:'', street:'', city:'', state:'', zip:'', country:'', phone:'', isDefault:false })

const cropperRef = ref(null)
const cropping = ref(false)
const cropSrc = ref('')
const cropOptions = {
  aspectRatio: 1,
  viewMode: 1,
  responsive: true,
  restore: false,
  checkCrossOrigin: false,
  checkOrientation: false,
  modal: true,
  guides: true,
  center: true,
  highlight: false,
  background: false,
  autoCrop: true,
  autoCropArea: 0.8,
  movable: true,
  rotatable: true,
  scalable: true,
  zoomable: true,
  zoomOnTouch: true,
  zoomOnWheel: true,
  wheelZoomRatio: 0.1,
  cropBoxMovable: true,
  cropBoxResizable: true,
  toggleDragModeOnDblclick: true,
}

function startEditUser(){
  userForm.value = { name: store.user.name, email: store.user.email, phone: store.user.phone, photo: store.user.photo }
  editingUser.value = true
}

function onPhotoChange(event){
  const file = event.target.files[0]
  if(file){
    const reader = new FileReader()
    reader.onload = (e) => {
      cropSrc.value = e.target.result
      cropping.value = true
    }
    reader.readAsDataURL(file)
  }
}

function cropImage(){
  const canvas = cropperRef.value.getCroppedCanvas()
  userForm.value.photo = canvas.toDataURL()
  cropping.value = false
}

function cancelCrop(){
  cropping.value = false
  cropSrc.value = ''
}

function saveUser(){
  store.updateUser(userForm.value)
  editingUser.value = false
}

function cancelEditUser(){
  editingUser.value = false
}

function startAddAddress(){
  addressForm.value = { name:'', street:'', city:'', state:'', zip:'', country:'', phone:'', isDefault:false }
  editingAddress.value = 'add'
}

function startEditAddress(index){
  if(index !== null && index !== undefined && store.user.addresses && store.user.addresses[index]){
    addressForm.value = { ...store.user.addresses[index] }
    editingAddress.value = index
  } else {
    editingAddress.value = null
  }
}

function saveAddress(){
  if(editingAddress.value === 'add'){
    store.addAddress(addressForm.value)
  } else {
    store.editAddress(editingAddress.value, addressForm.value)
  }
  if(addressForm.value.isDefault){
    store.setDefaultAddress(addressForm.value)
  }
  editingAddress.value = null
}

function cancelAddress(){
  editingAddress.value = null
}

function deleteAddress(index){
  if(confirm('Delete this address?')){
    store.deleteAddress(index)
  }
}

function logout(){
  store.logout()
  router.push('/')
}

function productTitle(id){ return store.products.find(p=>p.id===id)?.title || id }

onMounted(() => {
  const editAddressIndex = route.query.editAddress
  if (editAddressIndex !== undefined && editAddressIndex !== null) {
    const index = parseInt(editAddressIndex)
    if (!isNaN(index) && store.user.addresses && store.user.addresses[index]) {
      startEditAddress(index)
    }
    // Clear the query parameter after processing
    router.replace({ path: '/profile' })
  }
})
</script>
