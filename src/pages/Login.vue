<template>
  <section class="max-w-md mx-auto mt-6">
    <div class="mt-2">
      <div class="flex gap-4 mb-4 justify-center text-xl">
        <button :class="['btn', activeTab === 'login' ? 'btn-primary' : 'btn-outline']" @click="activeTab = 'login'">Login</button>
        <button :class="['btn', activeTab === 'register' ? 'btn-primary' : 'btn-outline']" @click="activeTab = 'register'">Register</button>
      </div>
      <div v-if="activeTab === 'login'" class="card p-3">
        <h3 class="font-semibold">Login</h3>
        <input v-model="login.email" placeholder="Email" class="input mt-2">
        <input v-model="login.password" placeholder="Password" type="password" class="input mt-2">
        <button class="btn btn-primary mt-2 w-full" @click="doLogin">Login</button>
        <p class="text-xs text-slate-400 mt-2">Admin: admin@xaliks.com / admin123 · User: user@xaliks.com / user123</p>
      </div>
      <div v-else class="card p-3">
        <h3 class="font-semibold">Register</h3>
        <input v-model="reg.name" placeholder="Full name" class="input mt-2">
        <input v-model="reg.email" placeholder="Email" class="input mt-2">
        <input v-model="reg.password" placeholder="Password" type="password" class="input mt-2">
        <button class="btn btn-ghost mt-2 w-full" @click="doRegister">Create Account</button>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
const store = useAppStore()
const router = useRouter()
const activeTab = ref('login')
const login = reactive({ email:'', password:'' })
const reg = reactive({ name:'', email:'', password:'' })
function doLogin(){ try{ store.login(login); router.push('/') }catch(e){ alert(e.message) } }
function doRegister(){ try{ store.register(reg); router.push('/') }catch(e){ alert(e.message) } }
</script>
