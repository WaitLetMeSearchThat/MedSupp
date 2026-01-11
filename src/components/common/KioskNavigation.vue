<template>
  <header class="gradient-nav glass-card sticky top-0 z-[var(--z-sticky)] py-4 border-b border-primary/10">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="flex items-center justify-between">
        <!-- Brand -->
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-xl">RMCI</span>
          </div>
          <div>
            <h1 class="text-xl font-bold text-primary-dark">{{ title }}</h1>
            <p class="text-xs text-secondary">{{ subtitle }}</p>
          </div>
        </div>
        
        <!-- Navigation Links -->
        <div class="flex items-center space-x-2">
          <!-- Kiosk Link -->
          <router-link 
            to="/kiosk"
            class="glass-card px-3 py-2 hover:bg-green-50 hover:text-green-600 transition-all duration-300 flex items-center space-x-2"
            :class="{ 'bg-green-100 text-green-700': $route.path === '/kiosk' }"
            title="Patient Kiosk"
          >
            <span>🏥</span>
            <span class="hidden sm:inline text-sm font-medium">Kiosk</span>
          </router-link>
          
          <!-- Office Kiosk Link -->
          <router-link 
            to="/office-kiosk"
            class="glass-card px-3 py-2 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 flex items-center space-x-2"
            :class="{ 'bg-blue-100 text-blue-700': $route.path === '/office-kiosk' }"
            title="Staff Station"
          >
            <span>🏢</span>
            <span class="hidden sm:inline text-sm font-medium">Office</span>
          </router-link>
          
          <!-- Login Portal Link -->
          <router-link 
            to="/"
            class="glass-card px-3 py-2 hover:bg-purple-50 hover:text-purple-600 transition-all duration-300 flex items-center space-x-2"
            :class="{ 'bg-purple-100 text-purple-700': $route.path === '/' }"
            title="Main Login"
          >
            <span>🔐</span>
            <span class="hidden sm:inline text-sm font-medium">Login</span>
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Dynamic title and subtitle based on current route
const title = computed(() => {
  switch (route.path) {
    case '/kiosk':
      return 'RMCI Queuing System'
    case '/office-kiosk':
      return 'Office Queue Management'
    case '/':
      return 'RMCI Portal'
    default:
      return 'RMCI Medical Center'
  }
})

const subtitle = computed(() => {
  switch (route.path) {
    case '/kiosk':
      return 'Patient Kiosk'
    case '/office-kiosk':
      return 'Staff Station'
    case '/':
      return 'Main Portal'
    default:
      return 'Medical Services'
  }
})
</script>

