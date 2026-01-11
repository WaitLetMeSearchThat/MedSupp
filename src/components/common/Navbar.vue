<!-- Navbar.vue -->
<template>
  <nav class="gradient-nav glass-card sticky top-0 z-[var(--z-sticky)] border-b border-primary/10 shadow-sm">
    <div class="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 flex justify-center items-center relative py-4">
      <div class="flex gap-2 bg-[var(--bg-tertiary)] p-2 rounded-[var(--radius-full)] border border-[var(--border-primary)] shadow-[var(--shadow-inner)]">
        <router-link 
          to="/" 
          class="flex items-center gap-3 px-6 py-3 rounded-[var(--radius-md)] text-decoration-none transition-all duration-[var(--transition-normal)] relative border-2 border-transparent cursor-pointer min-w-[140px]"
          :class="{ 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-inverse shadow-lg': $route.path === '/' }"
        >
          <div class="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-secondary)] flex items-center justify-center transition-all duration-[var(--transition-normal)]"
               :class="{ 'bg-white bg-opacity-20 border-white border-opacity-30': $route.path === '/' }">
            <svg class="w-5 h-5 text-[var(--primary)] stroke-2 stroke-linecap-round stroke-linejoin-round fill-none transition-all duration-[var(--transition-normal)]" 
                 :class="{ 'text-inverse': $route.path === '/' }"
                 viewBox="0 0 24 24">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div class="flex flex-col gap-px">
            <div class="text-sm font-semibold text-[var(--text-primary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-inverse': $route.path === '/' }">Login Portal</div>
            <div class="text-xs text-[var(--text-tertiary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-white text-opacity-90': $route.path === '/' }">Access System</div>
          </div>
          <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to animate-pulse" v-if="$route.path === '/'"></div>
        </router-link>

        <router-link 
          to="/doctor" 
          class="flex items-center gap-3 px-6 py-3 rounded-[var(--radius-md)] text-decoration-none transition-all duration-[var(--transition-normal)] relative border-2 border-transparent cursor-pointer min-w-[140px]"
          :class="{ 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-inverse shadow-lg': $route.path === '/doctor' }"
        >
          <div class="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-secondary)] flex items-center justify-center transition-all duration-[var(--transition-normal)]"
               :class="{ 'bg-white bg-opacity-20 border-white border-opacity-30': $route.path === '/doctor' }">
            <svg class="w-5 h-5 text-[var(--primary)] stroke-2 stroke-linecap-round stroke-linejoin-round fill-none transition-all duration-[var(--transition-normal)]" 
                 :class="{ 'text-inverse': $route.path === '/doctor' }"
                 viewBox="0 0 24 24">
              <path d="M5.121 17.804A7 7 0 1115.804 5.12 7 7 0 015.12 17.804zM12 15v3m0 0v3m0-3h3m-3 0H9" />
            </svg>
          </div>
          <div class="flex flex-col gap-px">
            <div class="text-sm font-semibold text-[var(--text-primary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-inverse': $route.path === '/doctor' }">Doctor</div>
            <div class="text-xs text-[var(--text-tertiary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-white text-opacity-90': $route.path === '/doctor' }">Medical Access</div>
          </div>
          <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to animate-pulse" v-if="$route.path === '/doctor'"></div>
        </router-link>

        <router-link 
          to="/nurse" 
          class="flex items-center gap-3 px-6 py-3 rounded-[var(--radius-md)] text-decoration-none transition-all duration-[var(--transition-normal)] relative border-2 border-transparent cursor-pointer min-w-[140px]"
          :class="{ 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-inverse shadow-lg': $route.path === '/nurse' }"
        >
          <div class="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-secondary)] flex items-center justify-center transition-all duration-[var(--transition-normal)]"
               :class="{ 'bg-white bg-opacity-20 border-white border-opacity-30': $route.path === '/nurse' }">
            <svg class="w-5 h-5 text-[var(--primary)] stroke-2 stroke-linecap-round stroke-linejoin-round fill-none transition-all duration-[var(--transition-normal)]"
                 :class="{ 'text-inverse': $route.path === '/nurse' }"
                 viewBox="0 0 24 24">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="flex flex-col gap-px">
            <div class="text-sm font-semibold text-[var(--text-primary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-inverse': $route.path === '/nurse' }">Nurse</div>
            <div class="text-xs text-[var(--text-tertiary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-white text-opacity-90': $route.path === '/nurse' }">Clinical Support</div>
          </div>
          <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to animate-pulse" v-if="$route.path === '/nurse'"></div>
        </router-link>

        <router-link 
          to="/patient" 
          class="flex items-center gap-3 px-6 py-3 rounded-[var(--radius-md)] text-decoration-none transition-all duration-[var(--transition-normal)] relative border-2 border-transparent cursor-pointer min-w-[140px]"
          :class="{ 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-inverse shadow-lg': $route.path === '/patient' }"
        >
          <div class="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-secondary)] flex items-center justify-center transition-all duration-[var(--transition-normal)]"
               :class="{ 'bg-white bg-opacity-20 border-white border-opacity-30': $route.path === '/patient' }">
            <svg class="w-5 h-5 text-[var(--primary)] stroke-2 stroke-linecap-round stroke-linejoin-round fill-none transition-all duration-[var(--transition-normal)]"
                 :class="{ 'text-inverse': $route.path === '/patient' }"
                 viewBox="0 0 24 24">
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div class="flex flex-col gap-px">
            <div class="text-sm font-semibold text-[var(--text-primary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-inverse': $route.path === '/patient' }">Patient</div>
            <div class="text-xs text-[var(--text-tertiary)] transition-colors duration-[var(--transition-normal)]" :class="{ 'text-white text-opacity-90': $route.path === '/patient' }">Personal Access</div>
          </div>
          <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to animate-pulse" v-if="$route.path === '/patient'"></div>
        </router-link>
      </div>

      <button @click="toggleTheme" class="absolute right-8 bg-[var(--bg-tertiary)] border border-[var(--border-primary)] rounded-[var(--radius-full)] w-11 h-11 flex items-center justify-center cursor-pointer transition-all duration-[var(--transition-normal)] shadow-[var(--shadow-sm)] hover:bg-[var(--bg-secondary)] hover:rotate-15 hover:shadow-[var(--shadow-md)]" title="Toggle Theme">
        <svg v-if="isDark" class="w-5 h-5 text-[var(--text-secondary)] stroke-2 stroke-linecap-round stroke-linejoin-round fill-none" viewBox="0 0 24 24">
          <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
        <svg v-else class="w-5 h-5 text-[var(--text-secondary)] stroke-2 stroke-linecap-round stroke-linejoin-round fill-none" viewBox="0 0 24 24">
          <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, computed, inject, watchEffect } from 'vue'

const route = useRoute()

// Check if theme context exists, provide fallback
const theme = inject('theme', null)

// Provide fallback theme functionality if not injected
const isDark = ref(false)
const localToggleTheme = () => {
  isDark.value = !isDark.value
}

// Use injected theme if available
if (theme) {
  // Watch for theme changes from provider
  watchEffect(() => {
    isDark.value = theme.isDark?.value || theme.isDark
  })
}

// Unified toggle function
const toggleTheme = () => {
  if (theme && theme.toggleTheme) {
    theme.toggleTheme()
  } else {
    localToggleTheme()
  }
}

// Computed property for reactive theme state
const currentIsDark = computed(() => {
  return theme ? (theme.isDark?.value || theme.isDark) : isDark.value
})
</script>

