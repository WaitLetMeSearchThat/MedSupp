<!-- ThemeProvider.vue -->
<template>
  <div :class="themeClasses" id="theme-provider">
    <!-- Animated Background Gradient -->
    <div v-if="showAnimatedBackground" class="animated-bg">
      <div class="gradient-blob blob-1"></div>
      <div class="gradient-blob blob-2"></div>
      <div class="gradient-blob blob-3"></div>
      <div class="noise-overlay"></div>
    </div>
    
    <!-- Theme Toggle Floating Button -->
    <button 
      v-if="showThemeToggle"
      class="theme-toggle-btn"
      @click="toggleTheme"
      :title="`Switch to ${isDark ? 'light' : 'dark'} mode`"
    >
      <span class="toggle-icon">{{ isDark ? '☀️' : '🌙' }}</span>
      <span class="toggle-text">{{ isDark ? 'Light Mode' : 'Dark Mode' }}</span>
    </button>
    
    <div class="theme-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, provide, watch } from 'vue'

const props = defineProps({
  initialTheme: {
    type: String,
    default: 'auto',
    validator: (value) => ['light', 'dark', 'auto', 'gradient', 'neon', 'cyber'].includes(value)
  },
  showAnimatedBackground: {
    type: Boolean,
    default: true
  },
  showThemeToggle: {
    type: Boolean,
    default: true
  }
})

const currentTheme = ref(props.initialTheme)
const isDark = ref(false)
const themeMode = ref('standard') // standard, gradient, neon, cyber

// Provide theme to child components
provide('theme', {
  currentTheme,
  isDark,
  themeMode,
  toggleTheme,
  setTheme,
  setThemeMode
})

// Update theme based on system preference
onMounted(() => {
  if (currentTheme.value === 'auto') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
    isDark.value = prefersDark.matches
    prefersDark.addEventListener('change', handleSystemThemeChange)
  } else {
    isDark.value = currentTheme.value === 'dark'
  }
  
  // Load saved theme preferences
  const savedTheme = localStorage.getItem('luxe-theme')
  const savedMode = localStorage.getItem('luxe-theme-mode')
  
  if (savedTheme) {
    currentTheme.value = savedTheme
    isDark.value = savedTheme === 'dark' || (savedTheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  }
  
  if (savedMode) {
    themeMode.value = savedMode
  }
  
  updateThemeVariables()
})

const themeClasses = computed(() => {
  const classes = []
  classes.push(isDark.value ? 'theme-dark' : 'theme-light')
  classes.push(`theme-mode-${themeMode.value}`)
  if (props.showAnimatedBackground) classes.push('has-animated-bg')
  return classes.join(' ')
})

function toggleTheme() {
  const newTheme = isDark.value ? 'light' : 'dark'
  setTheme(newTheme)
  
  // Add toggle animation
  const btn = document.querySelector('.theme-toggle-btn')
  if (btn) {
    btn.style.transform = 'scale(0.95)'
    setTimeout(() => {
      btn.style.transform = 'scale(1)'
    }, 150)
  }
}

function setTheme(theme) {
  currentTheme.value = theme
  isDark.value = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  
  // Save to localStorage
  localStorage.setItem('luxe-theme', theme)
  
  updateThemeVariables()
  
  // Dispatch theme change event
  window.dispatchEvent(new CustomEvent('theme-change', { 
    detail: { theme, isDark: isDark.value } 
  }))
}

function setThemeMode(mode) {
  themeMode.value = mode
  localStorage.setItem('luxe-theme-mode', mode)
  updateThemeVariables()
}

function handleSystemThemeChange(e) {
  if (currentTheme.value === 'auto') {
    isDark.value = e.matches
    updateThemeVariables()
  }
}

function updateThemeVariables() {
  const root = document.documentElement
  const theme = isDark.value ? darkTheme : lightTheme
  
  Object.entries(theme).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value)
  })
  
  // Add mode-specific variables
  const modeVars = getThemeModeVariables(themeMode.value, isDark.value)
  Object.entries(modeVars).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value)
  })
}

function getThemeModeVariables(mode, isDark) {
  const base = isDark ? darkModeVars : lightModeVars
  return {
    ...base[mode] || base.standard
  }
}

// Enhanced Light Theme with Gradients
const lightTheme = {
  // Core Colors
  'bg-primary': '#ffffff',
  'bg-secondary': '#f8fafc',
  'bg-tertiary': '#f1f5f9',
  
  // Gradient Backgrounds
  'bg-gradient-from': '#ffffff',
  'bg-gradient-to': '#f0f9ff',
  'bg-gradient-accent': '#e0f2fe',
  'bg-gradient-card': 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
  'bg-gradient-nav': 'linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 100%)',
  'bg-gradient-sidebar': 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
  
  // Glassmorphism
  'glass-bg': 'rgba(255, 255, 255, 0.85)',
  'glass-border': 'rgba(255, 255, 255, 0.2)',
  'glass-shadow': '0 8px 32px rgba(0, 0, 0, 0.1)',
  
  // Text Colors
  'text-primary': '#1e293b',
  'text-secondary': '#475569',
  'text-tertiary': '#64748b',
  'text-inverse': '#ffffff',
  'text-gradient': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
  
  // Border Colors
  'border-primary': '#e2e8f0',
  'border-secondary': '#cbd5e1',
  'border-accent': '#93c5fd',
  'border-glow': 'rgba(59, 130, 246, 0.3)',
  
  // Primary Colors - Blue Gradient
  'primary': '#3b82f6',
  'primary-light': '#93c5fd',
  'primary-dark': '#1d4ed8',
  'primary-gradient': 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
  'primary-gradient-hover': 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
  'primary-glow': '0 0 20px rgba(59, 130, 246, 0.3)',
  
  // Secondary Colors - Emerald Gradient
  'secondary': '#10b981',
  'secondary-light': '#34d399',
  'secondary-dark': '#047857',
  'secondary-gradient': 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
  'secondary-gradient-hover': 'linear-gradient(135deg, #059669 0%, #065f46 100%)',
  'secondary-glow': '0 0 20px rgba(16, 185, 129, 0.3)',
  
  // Accent Colors - Cyan Gradient
  'accent': '#06b6d4',
  'accent-light': '#67e8f9',
  'accent-dark': '#0e7490',
  'accent-gradient': 'linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)',
  'accent-gradient-hover': 'linear-gradient(135deg, #0891b2 0%, #164e63 100%)',
  'accent-glow': '0 0 20px rgba(6, 182, 212, 0.3)',
  
  // Status Colors
  'success': '#10b981',
  'success-gradient': 'linear-gradient(135deg, #10b981, #047857)',
  'warning': '#f59e0b',
  'warning-gradient': 'linear-gradient(135deg, #f59e0b, #d97706)',
  'error': '#ef4444',
  'error-gradient': 'linear-gradient(135deg, #ef4444, #dc2626)',
  'info': '#3b82f6',
  'info-gradient': 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
  
  // Shadows with Depth
  'shadow-sm': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.1)',
  'shadow-md': '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  'shadow-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  'shadow-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  'shadow-2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
  'shadow-inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  'shadow-glow': '0 0 30px rgba(59, 130, 246, 0.15)',
  
  // Border Radius
  'radius-sm': '0.375rem',
  'radius-md': '0.75rem',
  'radius-lg': '1.25rem',
  'radius-xl': '2rem',
  'radius-2xl': '3rem',
  'radius-full': '9999px',
  'radius-blob': '40% 60% 70% 30% / 40% 50% 60% 50%',
  
  // Transitions
  'transition-fast': '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  'transition-normal': '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  'transition-slow': '500ms cubic-bezier(0.4, 0, 0.2, 1)',
  'transition-bounce': '300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  
  // Blur Effects
  'blur-sm': 'blur(8px)',
  'blur-md': 'blur(16px)',
  'blur-lg': 'blur(24px)',
  'blur-xl': 'blur(32px)',
  
  // Z-index
  'z-dropdown': '1000',
  'z-sticky': '1020',
  'z-fixed': '1030',
  'z-modal': '1040',
  'z-popover': '1050',
  'z-tooltip': '1060',
  'z-toast': '1070',
  
  // Spacing
  'spacing-xs': '0.25rem',
  'spacing-sm': '0.5rem',
  'spacing-md': '1rem',
  'spacing-lg': '1.5rem',
  'spacing-xl': '2rem',
  'spacing-2xl': '3rem'
}

// Enhanced Dark Theme with Gradients
const darkTheme = {
  // Core Colors
  'bg-primary': '#0a0a0a',
  'bg-secondary': '#171717',
  'bg-tertiary': '#262626',
  
  // Gradient Backgrounds
  'bg-gradient-from': '#0a0a0a',
  'bg-gradient-to': '#1e1b4b',
  'bg-gradient-accent': '#312e81',
  'bg-gradient-card': 'linear-gradient(145deg, #0f172a 0%, #1e293b 100%)',
  'bg-gradient-nav': 'linear-gradient(90deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)',
  'bg-gradient-sidebar': 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
  
  // Glassmorphism
  'glass-bg': 'rgba(15, 23, 42, 0.85)',
  'glass-border': 'rgba(255, 255, 255, 0.1)',
  'glass-shadow': '0 8px 32px rgba(0, 0, 0, 0.3)',
  
  // Text Colors
  'text-primary': '#f8fafc',
  'text-secondary': '#e2e8f0',
  'text-tertiary': '#cbd5e1',
  'text-inverse': '#0f172a',
  'text-gradient': 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
  
  // Border Colors
  'border-primary': '#334155',
  'border-secondary': '#475569',
  'border-accent': '#3b82f6',
  'border-glow': 'rgba(96, 165, 250, 0.3)',
  
  // Primary Colors - Blue Gradient
  'primary': '#60a5fa',
  'primary-light': '#93c5fd',
  'primary-dark': '#1d4ed8',
  'primary-gradient': 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
  'primary-gradient-hover': 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
  'primary-glow': '0 0 30px rgba(59, 130, 246, 0.4)',
  
  // Secondary Colors - Emerald Gradient
  'secondary': '#34d399',
  'secondary-light': '#6ee7b7',
  'secondary-dark': '#047857',
  'secondary-gradient': 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
  'secondary-gradient-hover': 'linear-gradient(135deg, #059669 0%, #065f46 100%)',
  'secondary-glow': '0 0 30px rgba(16, 185, 129, 0.4)',
  
  // Accent Colors - Cyan Gradient
  'accent': '#22d3ee',
  'accent-light': '#67e8f9',
  'accent-dark': '#0e7490',
  'accent-gradient': 'linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)',
  'accent-gradient-hover': 'linear-gradient(135deg, #0891b2 0%, #164e63 100%)',
  'accent-glow': '0 0 30px rgba(6, 182, 212, 0.4)',
  
  // Status Colors
  'success': '#10b981',
  'success-gradient': 'linear-gradient(135deg, #10b981, #047857)',
  'warning': '#fbbf24',
  'warning-gradient': 'linear-gradient(135deg, #f59e0b, #d97706)',
  'error': '#f87171',
  'error-gradient': 'linear-gradient(135deg, #ef4444, #dc2626)',
  'info': '#60a5fa',
  'info-gradient': 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
  
  // Shadows with Depth
  'shadow-sm': '0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
  'shadow-md': '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
  'shadow-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
  'shadow-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)',
  'shadow-2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
  'shadow-inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.2)',
  'shadow-glow': '0 0 40px rgba(59, 130, 246, 0.25)',
  
  // Border Radius (same as light)
  'radius-sm': '0.375rem',
  'radius-md': '0.75rem',
  'radius-lg': '1.25rem',
  'radius-xl': '2rem',
  'radius-2xl': '3rem',
  'radius-full': '9999px',
  'radius-blob': '40% 60% 70% 30% / 40% 50% 60% 50%',
  
  // Transitions (same as light)
  'transition-fast': '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  'transition-normal': '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  'transition-slow': '500ms cubic-bezier(0.4, 0, 0.2, 1)',
  'transition-bounce': '300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  
  // Blur Effects (same as light)
  'blur-sm': 'blur(8px)',
  'blur-md': 'blur(16px)',
  'blur-lg': 'blur(24px)',
  'blur-xl': 'blur(32px)',
  
  // Z-index (same as light)
  'z-dropdown': '1000',
  'z-sticky': '1020',
  'z-fixed': '1030',
  'z-modal': '1040',
  'z-popover': '1050',
  'z-tooltip': '1060',
  'z-toast': '1070',
  
  // Spacing (same as light)
  'spacing-xs': '0.25rem',
  'spacing-sm': '0.5rem',
  'spacing-md': '1rem',
  'spacing-lg': '1.5rem',
  'spacing-xl': '2rem',
  'spacing-2xl': '3rem'
}

// Theme Mode Variables
const lightModeVars = {
  standard: {
    'theme-glow': 'none',
    'theme-pulse': 'none',
    'theme-border-style': 'solid',
    'theme-shine': 'none'
  },
  gradient: {
    'theme-glow': '0 0 40px rgba(59, 130, 246, 0.2)',
    'theme-pulse': 'pulse 2s infinite',
    'theme-border-style': 'solid',
    'theme-shine': 'linear-gradient(120deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 70%)'
  },
  neon: {
    'theme-glow': '0 0 20px var(--primary), 0 0 40px var(--primary), 0 0 60px var(--primary)',
    'theme-pulse': 'neon-pulse 1.5s infinite alternate',
    'theme-border-style': 'solid',
    'theme-shine': 'none'
  },
  cyber: {
    'theme-glow': '0 0 30px rgba(96, 165, 250, 0.5), inset 0 0 30px rgba(96, 165, 250, 0.2)',
    'theme-pulse': 'cyber-scan 3s linear infinite',
    'theme-border-style': 'dashed',
    'theme-shine': 'linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.4), transparent)'
  }
}

const darkModeVars = {
  standard: {
    'theme-glow': 'none',
    'theme-pulse': 'none',
    'theme-border-style': 'solid',
    'theme-shine': 'none'
  },
  gradient: {
    'theme-glow': '0 0 50px rgba(59, 130, 246, 0.3)',
    'theme-pulse': 'pulse 3s infinite',
    'theme-border-style': 'solid',
    'theme-shine': 'linear-gradient(120deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 70%)'
  },
  neon: {
    'theme-glow': '0 0 30px var(--primary), 0 0 60px var(--primary), 0 0 100px var(--primary)',
    'theme-pulse': 'neon-pulse 2s infinite alternate',
    'theme-border-style': 'solid',
    'theme-shine': 'none'
  },
  cyber: {
    'theme-glow': '0 0 40px rgba(96, 165, 250, 0.6), inset 0 0 40px rgba(96, 165, 250, 0.3)',
    'theme-pulse': 'cyber-scan 2s linear infinite',
    'theme-border-style': 'dotted',
    'theme-shine': 'linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.6), transparent)'
  }
}
</script>

<style scoped>
.animated-bg {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.theme-content {
  position: relative;
  z-index: 1;
}

.gradient-blob {
  position: absolute;
  border-radius: var(--radius-blob);
  filter: blur(80px);
  opacity: 0.15;
  mix-blend-mode: overlay;
}

.blob-1 {
  width: 600px;
  height: 600px;
  background: var(--primary-gradient);
  top: -200px;
  right: -200px;
  animation: float-blob-1 20s ease-in-out infinite;
}

.blob-2 {
  width: 500px;
  height: 500px;
  background: var(--secondary-gradient);
  bottom: -150px;
  left: -150px;
  animation: float-blob-2 25s ease-in-out infinite reverse;
}

.blob-3 {
  width: 400px;
  height: 400px;
  background: var(--accent-gradient);
  top: 50%;
  left: 70%;
  animation: float-blob-3 30s ease-in-out infinite;
}

.noise-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
  opacity: 0.3;
  pointer-events: none;
}

.theme-toggle-btn {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: var(--z-fixed);
  background: var(--primary-gradient);
  color: var(--text-inverse);
  border: none;
  border-radius: var(--radius-full);
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  font-weight: 600;
  box-shadow: var(--shadow-lg);
  transition: all var(--transition-normal);
  backdrop-filter: var(--blur-md);
  border: 1px solid var(--border-glow);
}

.theme-toggle-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: var(--shadow-xl), var(--primary-glow);
}

.toggle-icon {
  font-size: 1.25rem;
}

.toggle-text {
  font-size: 0.875rem;
}

@keyframes float-blob-1 {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(-100px, -50px) rotate(120deg);
  }
  66% {
    transform: translate(50px, 100px) rotate(240deg);
  }
}

@keyframes float-blob-2 {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(100px, -100px) rotate(-120deg);
  }
  66% {
    transform: translate(-50px, 50px) rotate(-240deg);
  }
}

@keyframes float-blob-3 {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  50% {
    transform: translate(-100px, -100px) rotate(180deg);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.15;
  }
  50% {
    opacity: 0.25;
  }
}

@keyframes neon-pulse {
  from {
    opacity: 1;
    filter: brightness(1);
  }
  to {
    opacity: 0.8;
    filter: brightness(1.5);
  }
}

@keyframes cyber-scan {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(100% + 200px) 0;
  }
}
</style>

<style>
/* Global Theme Variables */

/* Enhanced Global Base Styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: var(--bg-gradient-card);
  color: var(--text-primary);
  min-height: 100vh;
  transition: all var(--transition-normal);
  overflow-x: hidden;
}

/* Gradient Text */
.gradient-text {
  background: var(--text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: 700;
}

/* Glassmorphism Components */
.glass-card {
  background: var(--glass-bg);
  backdrop-filter: var(--blur-md);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--glass-shadow);
  transition: all var(--transition-normal);
}

.glass-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl), var(--theme-glow);
}

/* Gradient Buttons */
.btn-gradient-primary {
  background: var(--primary-gradient);
  color: var(--text-inverse);
  border: none;
  border-radius: var(--radius-full);
  padding: 0.875rem 2rem;
  font-weight: 600;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-md);
}

.btn-gradient-primary:hover {
  background: var(--primary-gradient-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg), var(--primary-glow);
}

.btn-gradient-primary:active {
  transform: translateY(0);
}

.btn-gradient-primary::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: var(--theme-shine);
  transform: rotate(30deg);
  animation: shine 3s infinite;
}

.btn-gradient-secondary {
  background: var(--secondary-gradient);
  color: var(--text-inverse);
  border: none;
  border-radius: var(--radius-full);
  padding: 0.875rem 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-md);
}

.btn-gradient-secondary:hover {
  background: var(--secondary-gradient-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg), var(--secondary-glow);
}

/* Gradient Cards */
.gradient-card {
  background: var(--bg-gradient-card);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  position: relative;
  overflow: hidden;
  transition: all var(--transition-normal);
}

.gradient-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--primary-gradient);
}

.gradient-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-2xl), var(--theme-glow);
  border-color: var(--border-accent);
}

/* Animated Inputs */
.gradient-input {
  background: var(--bg-secondary);
  border: 2px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 0.875rem 1.25rem;
  color: var(--text-primary);
  font-size: 1rem;
  transition: all var(--transition-normal);
  width: 100%;
}

.gradient-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1), var(--shadow-md);
  background: var(--bg-primary);
}

/* Gradient Nav */
.gradient-nav {
  background: var(--bg-gradient-nav);
  backdrop-filter: var(--blur-lg);
  border-bottom: 1px solid var(--border-primary);
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}

/* Enhanced Typography */
h1, h2, h3, h4, h5, h6 {
  background: var(--text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

h1 { font-size: 3.5rem; }
h2 { font-size: 2.5rem; }
h3 { font-size: 2rem; }
h4 { font-size: 1.5rem; }
h5 { font-size: 1.25rem; }
h6 { font-size: 1rem; }

.text-gradient {
  background: var(--text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Status Badges */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.875rem;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.875rem;
}

.status-success {
  background: var(--success-gradient);
  color: white;
}

.status-warning {
  background: var(--warning-gradient);
  color: white;
}

.status-error {
  background: var(--error-gradient);
  color: white;
}

.status-info {
  background: var(--info-gradient);
  color: white;
}

/* Loading Spinner */
.spinner-gradient {
  width: 48px;
  height: 48px;
  border: 4px solid var(--border-primary);
  border-top-color: var(--primary);
  border-right-color: var(--secondary);
  border-bottom-color: var(--accent);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Progress Bar */
.progress-gradient {
  height: 8px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-gradient-fill {
  height: 100%;
  background: var(--primary-gradient);
  border-radius: var(--radius-full);
  animation: progress-load 2s ease-in-out infinite;
}

/* Animations */
@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes shine {
  0% { transform: translateX(-100%) rotate(30deg); }
  100% { transform: translateX(100%) rotate(30deg); }
}

@keyframes progress-load {
  0% { width: 0%; }
  50% { width: 100%; }
  100% { width: 0%; }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Animation Classes */
.animate-fade-in-up {
  animation: fade-in-up var(--transition-normal) ease-out;
}

.animate-scale-in {
  animation: scale-in var(--transition-normal) ease-out;
}

.animate-slide-in-left {
  animation: slide-in-left var(--transition-normal) ease-out;
}

.animate-slide-in-right {
  animation: slide-in-right var(--transition-normal) ease-out;
}

.animate-delay-100 { animation-delay: 100ms; }
.animate-delay-200 { animation-delay: 200ms; }
.animate-delay-300 { animation-delay: 300ms; }
.animate-delay-400 { animation-delay: 400ms; }
.animate-delay-500 { animation-delay: 500ms; }

/* Hover Effects */
.hover-lift {
  transition: transform var(--transition-normal);
}

.hover-lift:hover {
  transform: translateY(-4px);
}

.hover-glow {
  transition: box-shadow var(--transition-normal);
}

.hover-glow:hover {
  box-shadow: var(--shadow-xl), var(--theme-glow);
}

/* Gradient Backgrounds */
.bg-gradient-primary {
  background: var(--primary-gradient);
}

.bg-gradient-secondary {
  background: var(--secondary-gradient);
}

.bg-gradient-accent {
  background: var(--accent-gradient);
}

/* Border Glows */
.border-glow {
  border: 1px solid var(--border-accent);
  box-shadow: 0 0 15px var(--border-glow);
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
}

::-webkit-scrollbar-thumb {
  background: var(--primary-gradient);
  border-radius: var(--radius-full);
  border: 2px solid var(--bg-secondary);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--primary-gradient-hover);
}

/* Selection Color */
::selection {
  background: var(--primary);
  color: var(--text-inverse);
}

/* Focus Styles */
:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

/* Theme Mode Specific Styles */
.theme-mode-gradient .glass-card {
  animation: var(--theme-pulse);
}

.theme-mode-neon .glass-card {
  animation: var(--theme-pulse);
  border: 2px solid var(--border-accent);
}

.theme-mode-cyber .glass-card {
  border-style: var(--theme-border-style);
  position: relative;
  overflow: hidden;
}

.theme-mode-cyber .glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--theme-shine);
  animation: var(--theme-pulse);
}
</style>