<template>
  <section>
    <h2 class="text-2xl font-bold">Admin Dashboard</h2>
    <div class="flex flex-wrap gap-2 my-3">
      <button class="btn btn-ghost" :class="{'btn-primary':tab==='products'}" @click="tab='products'">Products</button>
      <button class="btn btn-ghost" :class="{'btn-primary':tab==='orders'}" @click="tab='orders'">Orders</button>
      <button class="btn btn-ghost" :class="{'btn-primary':tab==='users'}" @click="tab='users'">Users</button>
      <button class="btn btn-ghost" :class="{'btn-primary':tab==='carousel'}" @click="tab='carousel'">Carousel</button>
      <button class="btn btn-ghost" :class="{'btn-primary':tab==='settings'}" @click="tab='settings'">Settings</button>
    </div>

    <div v-if="tab==='products'">
      <div class=" p-3">
        <h3 class="font-semibold">{{ edit ? 'Edit Product' : 'Add Product' }}</h3>
        <div class="grid md:grid-cols-3 gap-2 mt-2">
          <div>
            <label for="title" class="block text-sm font-medium mb-1">Title *</label>
            <input id="title" v-model="form.title" class="input">
          </div>
          <div>
            <label for="price" class="block text-sm font-medium mb-1">Price *</label>
            <input id="price" type="number" v-model.number="form.price" class="input">
          </div>
          <div>
            <label for="mrp" class="block text-sm font-medium mb-1">MRP</label>
            <input id="mrp" type="number" v-model.number="form.mrp" class="input">
          </div>
          <div>
            <label for="category" class="block text-sm font-medium mb-1">Category</label>
            <input id="category" v-model="form.category" class="input">
          </div>
          <div>
            <label for="thumb" class="block text-sm font-medium mb-1">Image URL</label>
            <input id="thumb" v-model="form.thumb" class="input">
          </div>
          <div>
            <label for="stock" class="block text-sm font-medium mb-1">Stock</label>
            <input id="stock" type="number" v-model.number="form.stock" class="input">
          </div>
          <div class="md:col-span-3">
            <label for="description" class="block text-sm font-medium mb-1">Description</label>
            <textarea id="description" v-model="form.description" class="input"></textarea>
          </div>
          <div>
            <label for="colors" class="block text-sm font-medium mb-1">Colors (comma)</label>
            <input id="colors" v-model="colors" class="input">
          </div>
          <div>
            <label for="sizes" class="block text-sm font-medium mb-1">Sizes (comma)</label>
            <input id="sizes" v-model="sizes" class="input">
          </div>
          <div>
            <label for="tags" class="block text-sm font-medium mb-1">Tags (comma)</label>
            <input id="tags" v-model="tags" class="input">
          </div>
        </div>
        <div class="flex gap-2 mt-2">
          <button class="btn btn-primary" @click="saveProduct">{{ edit ? 'Update' : 'Add' }}</button>
          <button class="btn btn-ghost" @click="resetForm">Reset</button>
        </div>
      </div>

      <div class="overflow-x-auto mt-3">
        <table class="min-w-[720px] w-full">
          <thead><tr class="text-left text-slate-400">
            <th class="p-2">Image</th><th class="p-2">Title</th><th class="p-2">Price</th><th class="p-2">Stock</th><th class="p-2">Actions</th>
          </tr></thead>
          <tbody>
            <tr v-for="p in store.products" :key="p.id" class="border-t border-slate-800">
              <td class="p-2"><img :src="p.thumb" class="w-14 h-14 object-cover rounded-lg border border-slate-800"></td>
              <td class="p-2">{{ p.title }}</td>
              <td class="p-2">₹{{ p.price.toLocaleString('en-IN') }}</td>
              <td class="p-2">{{ p.stock }}</td>
              <td class="p-2 space-x-2">
                <button class="btn btn-ghost px-2" @click="editProduct(p)">Edit</button>
                <button class="btn btn-ghost px-2 text-amber-300" @click="store.deleteProduct(p.id)">Delete</button>
                <RouterLink :to="`/product/${p.id}`" class="btn btn-ghost px-2">View</RouterLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="tab==='orders'">
      <div class="overflow-x-auto">
        <table class="min-w-[640px] w-full">
          <thead><tr class="text-left text-slate-400">
            <th class="p-2">User Name</th><th class="p-2">User ID</th><th class="p-2">Actions</th>
          </tr></thead>
          <tbody>
            <tr v-for="o in store.orders" :key="o.id" class="border-t border-slate-800">
              <td class="p-2">{{ store.users.find(u=>u.id===o.userId)?.name || 'Unknown' }}</td>
              <td class="p-2">{{ o.userId }}</td>
              <td class="p-2">
                <button class="btn btn-primary" @click="viewOrder(o)">View Order</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="selectedOrder" class="card p-4 mt-4">
        <h3 class="text-xl font-bold mb-4">Order Details</h3>
        <div class="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <p><strong>Order ID:</strong> {{ selectedOrder.id }}</p>
            <p><strong>User Name:</strong> {{ store.users.find(u=>u.id===selectedOrder.userId)?.name || 'Unknown' }}</p>
            <p><strong>User ID:</strong> {{ selectedOrder.userId }}</p>
            <p><strong>Email:</strong> {{ store.users.find(u=>u.id===selectedOrder.userId)?.email || 'N/A' }}</p>
          </div>
          <div>
            <p><strong>Status:</strong> <span class="tag">{{ selectedOrder.status }}</span></p>
            <p><strong>Total Amount:</strong> ₹{{ selectedOrder.amount.toLocaleString('en-IN') }}</p>
            <p><strong>Placed On:</strong> {{ new Date(selectedOrder.createdAt).toLocaleString() }}</p>
            <p><strong>Payment Method:</strong> {{ selectedOrder.method }}</p>
          </div>
        </div>
        <div class="mb-4">
          <h4 class="font-semibold mb-2">Items Ordered:</h4>
          <div class="space-y-2">
            <div v-for="(l,i) in selectedOrder.items" :key="i" class="flex justify-between items-center border border-slate-800 p-2 rounded">
              <div>{{ l.qty }} × {{ productTitle(l.id) }} (Size: {{ l.size }}, Color: {{ l.color }})</div>
              <div>₹{{ (store.products.find(p=>p.id===l.id)?.price || 0) * l.qty }}</div>
            </div>
          </div>
        </div>
        <div class="mb-4">
          <h4 class="font-semibold mb-2">Shipping Address:</h4>
          <div class="text-sm">
            <p><strong>Name:</strong> {{ selectedOrder.address.name || '-' }}</p>
            <p><strong>Phone:</strong> {{ selectedOrder.address.phone || '-' }}</p>
            <p><strong>Street:</strong> {{ selectedOrder.address.street || '-' }}</p>
            <p><strong>City:</strong> {{ selectedOrder.address.city || '-' }}</p>
            <p><strong>State:</strong> {{ selectedOrder.address.state || '-' }}</p>
            <p><strong>Zip:</strong> {{ selectedOrder.address.zip || '-' }}</p>
            <p><strong>Country:</strong> {{ selectedOrder.address.country || '-' }}</p>
          </div>
        </div>
        <div class="mb-4">
          <h4 class="font-semibold mb-2">Order Timeline:</h4>
          <ul class="list-disc ml-6 text-sm">
            <li v-for="t in (selectedOrder.timeline||[])" :key="t.ts">{{ new Date(t.ts).toLocaleString() }} — {{ t.text }}</li>
          </ul>
        </div>
        <div class="mb-4">
          <h4 class="font-semibold mb-2">Order Note:</h4>
          <p>{{ selectedOrder.note || 'No note provided.' }}</p>
        </div>
        <div class="flex gap-2">
          <select v-model="selectedOrder.status" class="input" @change="store.updateOrderStatus(selectedOrder.id, selectedOrder.status)">
            <option>Processing</option>
            <option>Packed</option>
            <option>Shipped</option>
            <option>Out for delivery</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
          <button class="btn btn-ghost" @click="selectedOrder = null">Close</button>
        </div>
      </div>
    </div>

    <div v-if="tab==='users'">
      <div class="overflow-x-auto">
        <table class="min-w-[640px] w-full">
          <thead><tr class="text-left text-slate-400">
            <th class="p-2">ID</th><th class="p-2">Name</th><th class="p-2">Email</th><th class="p-2">Role</th><th class="p-2">Actions</th>
          </tr></thead>
          <tbody>
            <tr v-for="u in store.users" :key="u.id" class="border-t border-slate-800">
              <td class="p-2">{{ u.id }}</td>
              <td class="p-2">{{ u.name }}</td>
              <td class="p-2">{{ u.email }}</td>
              <td class="p-2">
                <select v-model="u.role" class="input" @change="store.updateUserRole(u.id, u.role)">
                  <option>user</option>
                  <option>admin</option>
                </select>
              </td>
              <td class="p-2 space-x-2">
                <button class="btn btn-primary" @click="viewUser(u)">View User</button>
                <button class="btn btn-ghost px-2 text-amber-300" @click="confirmRemove(u.id)">Remove</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="selectedUser" class="card p-4 mt-4">
        <h3 class="text-xl font-bold mb-4">User Details</h3>
        <div class="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <p><strong>User ID:</strong> {{ selectedUser.id }}</p>
            <p><strong>Name:</strong> {{ selectedUser.name }}</p>
            <p><strong>Email:</strong> {{ selectedUser.email }}</p>
            <p><strong>Phone:</strong> {{ selectedUser.phone || '-' }}</p>
            <p><strong>Role:</strong> 
              <select v-model="selectedUser.role" class="input" @change="store.updateUserRole(selectedUser.id, selectedUser.role)">
                <option>user</option>
                <option>admin</option>
              </select>
            </p>
          </div>
          <div>
            <h4 class="font-semibold mb-2">Addresses:</h4>
            <div v-if="selectedUser.addresses && selectedUser.addresses.length > 0" class="space-y-2">
              <div v-for="(addr, idx) in selectedUser.addresses" :key="idx" class="border border-slate-800 p-2 rounded">
                <p><strong>Street:</strong> {{ addr.street || '-' }}</p>
                <p><strong>City:</strong> {{ addr.city || '-' }}</p>
                <p><strong>State:</strong> {{ addr.state || '-' }}</p>
                <p><strong>Zip:</strong> {{ addr.zip || '-' }}</p>
                <p><strong>Country:</strong> {{ addr.country || '-' }}</p>
                <p><strong>Phone:</strong> {{ addr.phone || '-' }}</p>
              </div>
            </div>
            <div v-else>No addresses available.</div>
          </div>
        </div>
        <div class="mb-4">
          <h4 class="font-semibold mb-2">User Orders:</h4>
          <div v-if="userOrders.length > 0" class="space-y-2">
            <div v-for="order in userOrders" :key="order.id" class="border border-slate-800 p-2 rounded flex justify-between items-center">
              <div>
                <p><strong>Order ID:</strong> {{ order.id }}</p>
                <p><strong>Status:</strong> <span class="tag">{{ order.status }}</span></p>
                <p><strong>Placed On:</strong> {{ new Date(order.createdAt).toLocaleString() }}</p>
              </div>
              <div>
                <select v-model="order.status" class="input" @change="store.updateOrderStatus(order.id, order.status)">
                  <option>Processing</option>
                  <option>Packed</option>
                  <option>Shipped</option>
                  <option>Out for delivery</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>
          </div>
          <div v-else>No orders found for this user.</div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-ghost" @click="selectedUser = null">Close</button>
        </div>
      </div>
    </div>

    <div v-if="tab==='carousel'">
      <div class="p-3">
        <h3 class="font-semibold">Manage Carousel Slides</h3>
        <div class="mt-2">
          <div v-for="(slide, index) in store.carouselSlides" :key="slide.id" class="flex items-center gap-2 mb-2 p-2 border border-slate-800 rounded">
            <img :src="slide.image" :alt="slide.alt" class="w-16 h-16 object-cover rounded">
            <div class="flex-1">
              <p class="text-sm">{{ slide.alt }}</p>
              <p class="text-xs text-slate-400">{{ slide.image }}</p>
            </div>
            <button class="btn btn-ghost px-2" @click="editSlide(index)">Edit</button>
            <button class="btn btn-ghost px-2 text-amber-300" @click="deleteSlide(index)">Delete</button>
          </div>
        </div>
        <div class="mt-4">
          <h4 class="font-semibold">{{ editSlideIndex !== null ? 'Edit Slide' : 'Add New Slide' }}</h4>
          <div class="grid md:grid-cols-2 gap-2 mt-2">
            <div>
              <label for="slide-image" class="block text-sm font-medium mb-1">Image URL</label>
              <input id="slide-image" v-model="slideForm.image" class="input" placeholder="https://example.com/image.jpg">
            </div>
            <div>
              <label for="slide-alt" class="block text-sm font-medium mb-1">Alt Text</label>
              <input id="slide-alt" v-model="slideForm.alt" class="input" placeholder="Slide description">
            </div>
          </div>
          <div class="flex gap-2 mt-2">
            <button class="btn btn-primary" @click="saveSlide">{{ editSlideIndex !== null ? 'Update' : 'Add' }}</button>
            <button class="btn btn-ghost" @click="resetSlideForm">Reset</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="tab==='settings'">
      <div class="card p-3">
        <h3 class="font-semibold">Store Settings (local)</h3>
        <p class="text-sm text-slate-400">Everything is stored in localStorage for this browser.</p>
        <button class="btn btn-ghost text-amber-300 mt-2" @click="wipe">Clear All Local Data</button>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, reactive, computed } from 'vue'
import { useAppStore } from '../stores/app'
const store = useAppStore()
const tab = ref('products')

const form = reactive({ id:'', title:'', price:0, mrp:0, category:'', thumb:'', stock:0, description:'', colors:[], sizes:[], tags:[] })
const edit = ref(false)
const colors = ref('')
const sizes = ref('')
const tags = ref('')
const slideForm = reactive({ image: '', alt: '' })
const editSlideIndex = ref(null)
const selectedOrder = ref(null)
const selectedUser = ref(null)
const userOrders = computed(() => selectedUser.value ? store.orders.filter(o => o.userId === selectedUser.value.id) : [])

function productTitle(id){ return store.products.find(p=>p.id===id)?.title || id }
function viewOrder(o){ selectedOrder.value = o }
function viewUser(u){ selectedUser.value = u }
function resetForm(){
  Object.assign(form, { id:'', title:'', price:0, mrp:0, category:'', thumb:'', stock:0, description:'', colors:[], sizes:[], tags:[] })
  colors.value = sizes.value = tags.value = ''
  edit.value = false
}
function editSlide(index){
  editSlideIndex.value = index
  Object.assign(slideForm, store.carouselSlides[index])
}
function deleteSlide(index){
  store.carouselSlides.splice(index, 1)
  store.updateCarouselSlides(store.carouselSlides)
}
function saveSlide(){
  if(editSlideIndex.value !== null){
    store.carouselSlides[editSlideIndex.value] = { ...slideForm, id: store.carouselSlides[editSlideIndex.value].id }
  }else{
    const newSlide = { ...slideForm, id: Date.now() }
    store.carouselSlides.push(newSlide)
  }
  store.updateCarouselSlides(store.carouselSlides)
  resetSlideForm()
}
function resetSlideForm(){
  Object.assign(slideForm, { image: '', alt: '' })
  editSlideIndex.value = null
}
function saveProduct(){
  const p = { ...form, colors: splitStr(colors.value), sizes: splitStr(sizes.value), tags: splitStr(tags.value) }
  if(edit.value) store.updateProduct(p); else store.addProduct(p)
  resetForm()
}
function editProduct(p){
  Object.assign(form, JSON.parse(JSON.stringify(p)))
  colors.value = (p.colors||[]).join(',')
  sizes.value = (p.sizes||[]).join(',')
  tags.value = (p.tags||[]).join(',')
  edit.value = true
}
function splitStr(s){ return s? s.split(',').map(x=>x.trim()).filter(Boolean): [] }
function exportProducts(){
  const data = JSON.stringify(store.products, null, 2)
  const blob = new Blob([data], {type:'application/json'})
  const url = URL.createObjectURL(blob)
  const a = Object.assign(document.createElement('a'), { href:url, download:'products.json' })
  a.click(); URL.revokeObjectURL(url)
}
function importProducts(e){
  const file = e.target.files[0]; if(!file) return
  const reader = new FileReader()
  reader.onload = () => {
    try{
      let arr
      if(file.name.endsWith('.csv')){
        arr = csvToProducts(reader.result)
      }else{
        arr = JSON.parse(reader.result)
      }
      if(Array.isArray(arr)) arr.forEach(p=> store.addProduct(p))
    }catch(err){ alert('Invalid file') }
  }
  reader.readAsText(file)
}
function csvToProducts(text){
  const [header, ...rows] = text.trim().split(/\r?\n/)
  const keys = header.split(',').map(s=>s.trim())
  return rows.map(r=>{
    const cols = r.split(',')
    const obj = {}; keys.forEach((k,i)=> obj[k] = cols[i])
    if(obj.price) obj.price = Number(obj.price)
    if(obj.mrp) obj.mrp = Number(obj.mrp)
    if(obj.stock) obj.stock = Number(obj.stock)
    if(obj.colors) obj.colors = obj.colors.split('|')
    if(obj.sizes) obj.sizes = obj.sizes.split('|')
    if(obj.tags) obj.tags = obj.tags.split('|')
    obj.id = obj.id || ('sku-'+Date.now()+Math.random().toString(36).slice(2,5))
    return obj
  })
}
function confirmRemove(id){ if(confirm('Remove user?')) store.removeUser(id) }
function wipe(){ if(confirm('This clears all local data. Continue?')) store.wipeAll() }
</script>
