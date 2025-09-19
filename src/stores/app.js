import { defineStore } from 'pinia'
import initialProducts from '../data/initialProducts.json'

const load = (k,f)=>{ try{const v = localStorage.getItem(k); return v? JSON.parse(v): f} catch(e){ return f } }
const save = (k,v)=> localStorage.setItem(k, JSON.stringify(v))

export const useAppStore = defineStore('app',{
  state: () => ({
    products: load('xk_products', []),
    cart: load('xk_cart', []),
    wishlist: load('xk_wishlist', []),
    compare: load('xk_compare', []),
    orders: load('xk_orders', []),
    users: load('xk_users', []),
    user: load('xk_user', null),
    defaultAddress: load('xk_defaultAddress', null),
    coupons: load('xk_coupons', [{ code:'WELCOME10', type:'percent', value:10, active:true }]),
    reviews: load('xk_reviews', {}),
    _coupon: null,
    theme: load('xk_theme', 'light'),
    toast: { message: '', show: false },
    carouselSlides: load('xk_carouselSlides', [
      { id: 1, image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', alt: 'Nature 1' },
      { id: 2, image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80', alt: 'Nature 2' },
      { id: 3, image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80', alt: 'Nature 3' },
      { id: 4, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', alt: 'Nature 4' }
    ])
  }),
  getters:{
    productById: (s)=>(id)=> s.products.find(p=>p.id===id),
    cartLines: (s)=> s.cart.map(l=>{
      const p = s.products.find(x=>x.id===l.id)
      const price = p? p.price:0
      return { ...l, title:p?.title||'Unknown', thumb:p?.thumb||'', price, subtotal: price*l.qty }
    }),
    subtotal(){ return this.cartLines.reduce((a,b)=>a+b.subtotal,0) },
    shipping(){ return this.subtotal>999? 0 : (this.subtotal? 49 : 0) },
    tax(){ return Math.round(this.subtotal * 0.05) },
    discount(){ return this._coupon ? this.applyCouponAmount(this._coupon) : 0 },
    grandTotal(){ return Math.max(0, this.subtotal + this.shipping + this.tax - this.discount) },
    myOrders(s){ return s.orders.filter(o=> o.userId === s.user?.id) }
  },
  actions:{
    init(){
      if(this.products.length === 0 || !Array.isArray(this.products) || this.products.some(p => !p.id || !p.title)){
        this.products = initialProducts
        save('xk_products', this.products)
      }
      if(this.users.length===0){
        this.users = [
          { id:'admin', name:'Admin', email:'admin@xaliks.com', role:'admin', password:'admin123' },
          { id:'u1', name:'Demo User', email:'user@xaliks.com', role:'user', password:'user123' }
        ]
      }
      if(!this.user){ this.user = { id:'guest', name:'Guest', role:'guest' } }
      if(this.user){
        this.user.phone = this.user.phone || ''
        this.user.photo = this.user.photo || ''
        this.user.addresses = this.user.addresses || []
        // Add id to existing addresses if not present
        this.user.addresses = this.user.addresses.map(addr => addr.id ? addr : { ...addr, id: 'addr-' + Date.now() + Math.random() })
      }
      if(!this.defaultAddress && this.user.addresses.length > 0){
        this.defaultAddress = this.user.addresses[0]
        save('xk_defaultAddress', this.defaultAddress)
      }
    },
    // Auth
    login({email, password}){
      const u = this.users.find(u=> u.email===email && u.password===password)
      if(!u) throw new Error('Invalid email or password')
      this.user = { ...u }; save('xk_user', this.user)
    },
    logout(){ this.user = { id:'guest', name:'Guest', role:'guest' }; save('xk_user', this.user) },
    register({name,email,password}){
      if(this.users.some(u=>u.email===email)) throw new Error('Email already registered')
      const id = 'u'+Date.now()
      const u = { id, name, email, role:'user', password, phone:'', photo:'', addresses:[] }
      this.users.push(u); save('xk_users', this.users)
      this.user = { ...u }; save('xk_user', this.user)
    },
    // Products
    addProduct(p){ p.id = p.id || ('sku-'+Date.now()); this.products.push(p); save('xk_products', this.products) },
    updateProduct(p){ const i=this.products.findIndex(x=>x.id===p.id); if(i>=0){ this.products[i]=p; save('xk_products', this.products)} },
    deleteProduct(id){ this.products = this.products.filter(x=>x.id!==id); save('xk_products', this.products) },
    // Reviews
    addReview(productId, {stars, comment}){
      if(this.user.role==='guest') throw new Error('Login required')
      const r = { id:'rev-'+Date.now(), userId:this.user.id, stars, comment, createdAt:new Date().toISOString() }
      const list = this.reviews[productId] || []
      list.unshift(r); this.reviews[productId]=list; save('xk_reviews', this.reviews)
    },
    // Cart
    addToCart({id, size='M', color='Default', qty=1}){
      const line = this.cart.find(l=> l.id===id && l.size===size && l.color===color)
      if(line) line.qty += qty; else this.cart.push({id,size,color,qty})
      save('xk_cart', this.cart)
      this.showToast('Added to cart')
    },
    setCartQty(i, qty){ this.cart[i].qty = Math.max(1, qty); save('xk_cart', this.cart) },
    removeCart(i){ this.cart.splice(i,1); save('xk_cart', this.cart) },
    clearCart(){ this.cart = []; save('xk_cart', this.cart) },
    // Wishlist/Compare
    toggleWish(id){
      const wasIn = this.wishlist.includes(id)
      this.wishlist = wasIn ? this.wishlist.filter(x=>x!==id) : [...this.wishlist,id]
      save('xk_wishlist', this.wishlist)
      this.showToast(wasIn ? 'Removed from wishlist' : 'Added to wishlist')
    },
    toggleCompare(id){
      const wasIn = this.compare.includes(id)
      this.compare = wasIn ? this.compare.filter(x=>x!==id) : [...this.compare,id]
      save('xk_compare', this.compare)
      this.showToast(wasIn ? 'Removed from compare' : 'Added to compare')
    },
    // Coupons
    applyCoupon(code){
      const c = this.coupons.find(c=> c.code.toUpperCase()===code.toUpperCase() && c.active)
      if(!c) throw new Error('Invalid/expired coupon'); this._coupon = c
    },
    clearCoupon(){ this._coupon = null },
    applyCouponAmount(c){ if(!c) return 0; if(c.type==='percent') return Math.round(this.subtotal*(c.value/100)); if(c.type==='flat') return Math.min(this.subtotal,c.value); return 0 },
    // Orders
    placeOrder({address, method='COD', note=''}){
      if(this.user.role==='guest') throw new Error('Login required')
      if(this.cart.length===0) throw new Error('Cart is empty')
      const order = { id:'ORD-'+Date.now(), items:JSON.parse(JSON.stringify(this.cart)), amount:this.grandTotal, address, method, note, status:'Processing', timeline:[{ts:new Date().toISOString(), text:'Order placed'}], createdAt:new Date().toISOString(), userId:this.user.id }
      this.orders.unshift(order); save('xk_orders', this.orders); this.clearCart(); this.clearCoupon(); return order
    },
    updateOrderStatus(id, status){ const o=this.orders.find(o=>o.id===id); if(o){ o.status=status; (o.timeline||[]).push({ts:new Date().toISOString(), text:'Status: '+status}); save('xk_orders', this.orders) } },
    // Users
    updateUserRole(id, role){ const u=this.users.find(u=>u.id===id); if(u){ u.role=role; save('xk_users', this.users) } },
    removeUser(id){ this.users = this.users.filter(u=>u.id!==id); save('xk_users', this.users) },
    // User Updates
    updateUser(updates){
      this.user = { ...this.user, ...updates }
      save('xk_user', this.user)
      // Also update in users array if not guest
      if(this.user.id !== 'guest'){
        const i = this.users.findIndex(u=>u.id===this.user.id)
        if(i>=0) this.users[i] = { ...this.users[i], ...updates }
        save('xk_users', this.users)
      }
    },
    addAddress(address){
      if(!this.user.addresses) this.user.addresses = []
      this.user.addresses.push({ ...address, id: 'addr-' + Date.now() })
      save('xk_user', this.user)
    },
    editAddress(index, address){
      if(this.user.addresses && this.user.addresses[index]){
        this.user.addresses[index] = address
        save('xk_user', this.user)
      }
    },
    deleteAddress(index){
      if(this.user.addresses && this.user.addresses[index]){
        this.user.addresses.splice(index, 1)
        save('xk_user', this.user)
      }
    },
    // Theme
    toggleTheme(){ this.theme = this.theme === 'light' ? 'dark' : 'light'; save('xk_theme', this.theme); this.applyTheme() },
    setTheme(theme){ this.theme = theme; save('xk_theme', this.theme); this.applyTheme() },
    applyTheme(){ document.documentElement.classList.toggle('dark', this.theme === 'dark') },
    // Toast
    showToast(message){ this.toast = { message, show: true }; setTimeout(() => this.toast.show = false, 2000) },
    // Carousel
    updateCarouselSlides(slides){ this.carouselSlides = slides; save('xk_carouselSlides', this.carouselSlides) },
    // Default Address
    setDefaultAddress(address){
      this.defaultAddress = address
      save('xk_defaultAddress', address)
    },
    // Dangerous
    wipeAll(){ ['xk_products','xk_cart','xk_wishlist','xk_compare','xk_orders','xk_users','xk_user','xk_reviews','xk_coupons','xk_theme','xk_carouselSlides'].forEach(k=> localStorage.removeItem(k)); location.reload() }
  }
})
