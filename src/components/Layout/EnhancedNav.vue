<!-- EnhancedNav.vue -->
<template>
  <nav class="theme-nav sticky-nav">
    <div class="nav-container">
      <div class="nav-content">
        <router-link 
          to="/" 
          class="nav-item"
          :class="{ 'active': $route.path === '/' }"
        >
          <div class="nav-icon">
            <svg viewBox="0 0 24 24">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div class="nav-text">
            <div class="nav-title">Login Portal</div>
            <div class="nav-subtitle">Access System</div>
          </div>
          <div class="nav-indicator" v-if="$route.path === '/'"></div>
        </router-link>

        <router-link 
          to="/doctor" 
          class="nav-item"
          :class="{ 'active': $route.path === '/doctor' }"
        >
          <div class="nav-icon">
            <svg viewBox="0 0 24 24">
              <path d="M5.121 17.804A7 7 0 1115.804 5.12 7 7 0 015.12 17.804zM12 15v3m0 0v3m0-3h3m-3 0H9" />
            </svg>
          </div>
          <div class="nav-text">
            <div class="nav-title">Doctor</div>
            <div class="nav-subtitle">Medical Access</div>
          </div>
          <div class="nav-indicator" v-if="$route.path === '/doctor'"></div>
        </router-link>

        <router-link 
          to="/nurse" 
          class="nav-item"
          :class="{ 'active': $route.path === '/nurse' }"
        >
          <div class="nav-icon">
            <svg viewBox="0 0 24 24">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="nav-text">
            <div class="nav-title">Nurse</div>
            <div class="nav-subtitle">Clinical Support</div>
          </div>
          <div class="nav-indicator" v-if="$route.path === '/nurse'"></div>
        </router-link>

        <router-link 
          to="/patient" 
          class="nav-item"
          :class="{ 'active': $route.path === '/patient' }"
        >
          <div class="nav-icon">
            <svg viewBox="0 0 24 24">
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div class="nav-text">
            <div class="nav-title">Patient</div>
            <div class="nav-subtitle">Personal Access</div>
          </div>
          <div class="nav-indicator" v-if="$route.path === '/patient'"></div>
        </router-link>
      </div>

      <div class="nav-actions">
        <!-- Staff Logout Button (shown when staff is logged in) -->
        <button 
          v-if="currentStaff" 
          @click="handleLogout" 
          class="logout-btn"
          title="Logout from Office Kiosk"
        >
          <svg viewBox="0 0 24 24" class="logout-icon">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
          <span class="logout-text">Logout <span class="logout-office">({{ currentStaff.office }})</span></span>
        </button>

        <button @click="toggleTheme" class="theme-toggle" title="Toggle Theme">
          <svg v-if="isDark" viewBox="0 0 24 24">
            <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
          <svg v-else viewBox="0 0 24 24">
            <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref, computed, inject, watchEffect, onMounted } from 'vue'
import { getOfficeOnDuty, clearOfficeOnDuty } from '../../constants/staffCredentials.js'

const route = useRoute()
const router = useRouter()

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

// Staff logout functionality
const currentStaff = ref(null)

const updateCurrentStaff = () => {
  currentStaff.value = getOfficeOnDuty()
}

const handleLogout = () => {
  clearOfficeOnDuty()
  currentStaff.value = null
  // Redirect to office kiosk login page
  router.push('/office-kiosk')
}

// Check for logged in staff on mount and set up storage event listener
onMounted(() => {
  updateCurrentStaff()
  
  // Listen for storage changes (when staff logs in/out in other tabs)
  window.addEventListener('storage', (event) => {
    if (event.key === 'rmciOfficeOnDuty') {
      updateCurrentStaff()
    }
  })
})
</script>

<style scoped>
/* Navigation Styles using CSS Variables */
.sticky-nav {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-primary);
  backdrop-filter: var(--blur-sm);
  -webkit-backdrop-filter: var(--blur-sm);
  box-shadow: var(--shadow-sm);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.nav-content {
  display: flex;
  gap: 0.5rem;
  background: var(--bg-secondary);
  padding: 0.5rem;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-primary);
  box-shadow: var(--shadow-inner);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-lg);
  text-decoration: none;
  transition: all var(--transition-normal);
  position: relative;
  background: transparent;
  border: 2px solid transparent;
  cursor: pointer;
  min-width: 140px;
}

.nav-item:hover {
  background: var(--bg-tertiary);
  transform: translateY(-2px) scale(1.05);
  box-shadow: var(--shadow-md);
}

.nav-item.active {
  background: linear-gradient(135deg, var(--primary-gradient-from), var(--primary-gradient-to));
  color: var(--text-inverse);
  box-shadow: var(--shadow-lg);
}

.nav-item.active .nav-title {
  color: var(--text-inverse);
}

.nav-item.active .nav-subtitle {
  color: rgba(255, 255, 255, 0.9);
}

.nav-item.active .nav-icon {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

.nav-item.active .nav-icon svg {
  stroke: var(--text-inverse);
}

.nav-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--bg-tertiary);
  border: 1px solid var(--border-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-normal);
}

.nav-icon svg {
  width: 20px;
  height: 20px;
  stroke: var(--primary);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
  transition: all var(--transition-normal);
}

.nav-text {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.nav-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  transition: color var(--transition-normal);
}

.nav-subtitle {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  transition: color var(--transition-normal);
}

.nav-indicator {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-gradient-from), var(--accent-gradient-to));
  animation: pulse 2s infinite;
}

.theme-toggle {
  position: absolute;
  right: 2rem;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-full);
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-sm);
}

.theme-toggle:hover {
  background: var(--bg-secondary);
  transform: rotate(15deg);
  box-shadow: var(--shadow-md);
}

.theme-toggle svg {
  width: 20px;
  height: 20px;
  stroke: var(--text-secondary);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

/* Logout Button Styles */
.logout-btn {
  position: absolute;
  right: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: var(--error-gradient);
  color: white;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

.logout-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg), 0 0 20px rgba(239, 68, 68, 0.3);
}

.logout-btn:active {
  transform: translateY(0);
}

.logout-icon {
  width: 18px;
  height: 18px;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

.logout-text {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.logout-office {
  opacity: 0.85;
  font-weight: 500;
  padding-left: 0.25rem;
  border-left: 1px solid rgba(255, 255, 255, 0.3);
}

/* Animations */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.1);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .nav-container {
    padding: 0.75rem 1rem;
  }
  
  .nav-content {
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .nav-item {
    min-width: 120px;
    padding: 0.5rem 1rem;
  }
  
  .theme-toggle {
    position: relative;
    right: auto;
    margin-left: 1rem;
  }
  
  .logout-btn {
    position: relative;
    right: auto;
    margin-left: 0.5rem;
    padding: 0.5rem 1rem;
  }
}

@media (max-width: 480px) {
  .nav-item {
    min-width: 100%;
    justify-content: flex-start;
  }
  
  .nav-text {
    flex: 1;
  }
  
  .nav-actions {
    display: flex;
    width: 100%;
    justify-content: center;
    margin-top: 0.75rem;
  }
  
  .logout-btn {
    flex: 1;
    max-width: 200px;
    justify-content: center;
  }
}
</style>