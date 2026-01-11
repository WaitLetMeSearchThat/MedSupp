<template>
  <header class="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo and Title -->
        <div class="flex items-center space-x-4">
          <div class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
            <span class="text-2xl">🏥</span>
          </div>
          <div>
            <h1 class="text-xl font-bold">Riverside Medical Center</h1>
            <p class="text-xs text-blue-200">Patient Queue Kiosk</p>
          </div>
        </div>
        
        <!-- Quick Info -->
        <div class="flex items-center space-x-6">
          <div class="hidden md:flex items-center space-x-2">
            <span class="text-sm text-blue-200">Today's Date:</span>
            <span class="font-semibold">{{ formattedDate }}</span>
          </div>
          <div class="hidden sm:flex items-center space-x-2">
            <span class="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
            <span class="text-sm">System Online</span>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'

const formattedDate = computed(() => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

