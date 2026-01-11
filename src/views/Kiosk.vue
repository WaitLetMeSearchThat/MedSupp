<!-- Kiosk.vue - Patient-facing queue kiosk for getting queue numbers -->
<template>
  <ThemeProvider :initial-theme="'light'" :show-animated-background="false">
    <div class="min-h-screen theme-container">
      <!-- Shared Navigation -->
      <KioskNavigation />

      <main class="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <!-- Big Now Serving Card - Updates in real-time -->
        <div class="glass-card gradient-card p-8 mb-8 animate-fade-in-up">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center space-x-4">
              <div class="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center animate-pulse">
                <span class="text-3xl text-white">📢</span>
              </div>
              <div>
                <h2 class="text-3xl font-bold text-primary-dark">Now Serving</h2>
                <p class="text-secondary">Current patient being served across all offices</p>
              </div>
            </div>
            <div class="text-right">
              <div class="text-sm text-secondary">Current Time</div>
              <div class="text-2xl font-bold text-primary-dark">{{ currentTime }}</div>
            </div>
          </div>
          
          <!-- Main Display Area -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div 
              v-for="office in offices" 
              :key="office"
              class="bg-white/50 rounded-xl p-4 text-center border-2 transition-all duration-300"
              :class="getOfficeBorderClass(office)"
            >
              <div class="text-2xl mb-2">{{ getOfficeEmoji(office) }}</div>
              <div class="text-sm text-secondary mb-1">{{ office }}</div>
              <div class="text-4xl font-bold" :class="getOfficeTextClass(office)">
                {{ queueCounts[office].current || '---' }}
              </div>
            </div>
          </div>
          
          <!-- Overall Stats -->
          <div class="flex justify-center space-x-8 mt-6 pt-4 border-t border-primary/20">
            <div class="text-center">
              <div class="text-3xl font-bold text-primary-dark">{{ totalActiveQueues }}</div>
              <div class="text-sm text-secondary">Patients Waiting</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-green-600">{{ totalServedToday }}</div>
              <div class="text-sm text-secondary">Served Today</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-blue-600">{{ avgWaitTime }}</div>
              <div class="text-sm text-secondary">Avg. Wait (min)</div>
            </div>
          </div>
        </div>

        <!-- Main Queuing Dashboard -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <!-- Office Selection Panel -->
          <div class="lg:col-span-2">
            <div class="glass-card gradient-card p-6 mb-6 animate-fade-in-up">
              <h2 class="text-2xl font-bold text-primary-dark mb-4">Select Office for Queue</h2>
              <p class="text-gray-600 mb-6">Choose the department you need to visit. Your queue number will be displayed after selection.</p>
              
              <!-- Office Selection Grid -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- Billing Office -->
                <div 
                  class="group glass-card p-5 border-2 border-transparent hover:border-blue-400 cursor-pointer transition-all duration-300"
                  :class="{ 'border-blue-500 bg-blue-50': selectedOffice === 'Billing' }"
                  @click="selectOffice('Billing')"
                >
                  <div class="flex items-center space-x-3 mb-3">
                    <div class="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center">
                      <span class="text-2xl text-blue-600">💰</span>
                    </div>
                    <div>
                      <h3 class="text-4xl font-bold text-primary-dark">Billing Office</h3>
                      <p class="text-xs text-secondary">Bill inquiries, payments, and adjustments</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="text-center">
                      <div class="text-xl font-bold text-blue-600">{{ queueCounts.Billing.current }}</div>
                      <div class="text-xs text-secondary">Now Serving</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-gray-600">{{ queueCounts.Billing.waiting }}</div>
                      <div class="text-xs text-secondary">Waiting</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-green-600">{{ queueCounts.Billing.served }}</div>
                      <div class="text-xs text-secondary">Served Today</div>
                    </div>
                  </div>
                </div>

                <!-- Claims Office -->
                <div 
                  class="group glass-card p-5 border-2 border-transparent hover:border-green-400 cursor-pointer transition-all duration-300"
                  :class="{ 'border-green-500 bg-green-50': selectedOffice === 'Claims' }"
                  @click="selectOffice('Claims')"
                >
                  <div class="flex items-center space-x-3 mb-3">
                    <div class="w-12 h-12 bg-gradient-to-br from-green-100 to-green-50 rounded-xl flex items-center justify-center">
                      <span class="text-2xl text-green-600">📋</span>
                    </div>
                    <div>
                      <h3 class="text-4xl font-bold text-primary-dark">Claims Office</h3>
                      <p class="text-xs text-secondary">Insurance claims and processing</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="text-center">
                      <div class="text-xl font-bold text-green-600">{{ queueCounts.Claims.current }}</div>
                      <div class="text-xs text-secondary">Now Serving</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-gray-600">{{ queueCounts.Claims.waiting }}</div>
                      <div class="text-xs text-secondary">Waiting</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-green-600">{{ queueCounts.Claims.served }}</div>
                      <div class="text-xs text-secondary">Served Today</div>
                    </div>
                  </div>
                </div>

                <!-- Admitting Office -->
                <div 
                  class="group glass-card p-5 border-2 border-transparent hover:border-purple-400 cursor-pointer transition-all duration-300"
                  :class="{ 'border-purple-500 bg-purple-50': selectedOffice === 'Admitting' }"
                  @click="selectOffice('Admitting')"
                >
                  <div class="flex items-center space-x-3 mb-3">
                    <div class="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl flex items-center justify-center">
                      <span class="text-2xl text-purple-600">🏥</span>
                    </div>
                    <div>
                      <h3 class="text-4xl font-bold text-primary-dark">Admitting Office</h3>
                      <p class="text-xs text-secondary">Patient admission and registration</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="text-center">
                      <div class="text-xl font-bold text-purple-600">{{ queueCounts.Admitting.current }}</div>
                      <div class="text-xs text-secondary">Now Serving</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-gray-600">{{ queueCounts.Admitting.waiting }}</div>
                      <div class="text-xs text-secondary">Waiting</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-green-600">{{ queueCounts.Admitting.served }}</div>
                      <div class="text-xs text-secondary">Served Today</div>
                    </div>
                  </div>
                </div>

                <!-- Cashier Office -->
                <div 
                  class="group glass-card p-5 border-2 border-transparent hover:border-orange-400 cursor-pointer transition-all duration-300"
                  :class="{ 'border-orange-500 bg-orange-50': selectedOffice === 'Cashier' }"
                  @click="selectOffice('Cashier')"
                >
                  <div class="flex items-center space-x-3 mb-3">
                    <div class="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-50 rounded-xl flex items-center justify-center">
                      <span class="text-2xl text-orange-600">💵</span>
                    </div>
                    <div>
                      <h3 class="text-4xl font-bold text-primary-dark">Cashier Office</h3>
                      <p class="text-xs text-secondary">Payment processing and receipts</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="text-center">
                      <div class="text-xl font-bold text-orange-600">{{ queueCounts.Cashier.current }}</div>
                      <div class="text-xs text-secondary">Now Serving</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-gray-600">{{ queueCounts.Cashier.waiting }}</div>
                      <div class="text-xs text-secondary">Waiting</div>
                    </div>
                    <div class="text-center">
                      <div class="text-xl font-bold text-green-600">{{ queueCounts.Cashier.served }}</div>
                      <div class="text-xs text-secondary">Served Today</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Patient Registration Form -->
            <div class="glass-card p-6 animate-fade-in-up" v-if="selectedOffice">
              <h3 class="text-xl font-bold text-primary-dark mb-4">Patient Information</h3>
              <form @submit.prevent="addToQueue" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-primary-dark mb-2">Patient Name</label>
                  <input 
                    v-model="patientName"
                    type="text" 
                    required
                    class="gradient-input w-full text-lg py-4"
                    placeholder="Enter patient name"
                    autofocus
                  >
                </div>
                
                <div class="flex items-center justify-between pt-4">
                  <div>
                    <p class="text-sm text-secondary">Selected Office: <span class="font-semibold text-primary">{{ selectedOffice }}</span></p>
                    <p class="text-xs text-secondary">Current Serving: <span class="font-semibold text-primary">{{ queueCounts[selectedOffice].current }}</span></p>
                  </div>
                  <button 
                    type="submit"
                    class="btn-gradient-primary px-8 py-4 text-lg"
                    :disabled="isAddingToQueue"
                  >
                    <span v-if="isAddingToQueue">Processing...</span>
                    <span v-else>Get Queue Number</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          <!-- Queue Display Panel -->
          <div>
            <!-- Active Queue Display with Auto-Reorder (Landscape Layout) -->
            <div class="glass-card gradient-card p-6 mb-6 sticky top-24">
              <h3 class="text-xl font-bold text-primary-dark mb-4">Current Queues</h3>
              <p class="text-xs text-secondary mb-4">Auto-sorted by recent activity</p>
              
              <!-- Office Queue Cards with Transitions - Landscape Layout -->
              <TransitionGroup name="office-reorder" tag="div" class="space-y-3">
                
                <!-- BIG CARD (Full Width - Most Recently Active Office) -->
                <div 
                  v-if="sortedOffices.length > 0"
                  :key="sortedOffices[0]"
                  class="queue-card-big w-full p-6 rounded-xl border-2 cursor-pointer transition-all duration-300"
                  :class="getBigCardClass(sortedOffices[0])"
                  @click="selectOffice(sortedOffices[0])"
                >
                  <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                      <span class="text-4xl">{{ getOfficeEmoji(sortedOffices[0]) }}</span>
                      <div>
                        <span class="text-3xl font-bold block">{{ sortedOffices[0] }}</span>
                        <span class="text-sm opacity-75">Now Serving</span>
                      </div>
                    </div>
                    <span class="text-sm px-4 py-2 rounded-full font-semibold"
                      :class="getWaitingBadgeClass(sortedOffices[0])"
                    >
                      {{ queueCounts[sortedOffices[0]].waiting }} waiting
                    </span>
                  </div>
                  <div class="text-center py-6 bg-white/40 rounded-lg">
                    <div class="text-6xl font-bold">{{ queueCounts[sortedOffices[0]].current || '---' }}</div>
                  </div>
                  <div class="flex justify-between mt-4 text-sm">
                    <span>{{ queueCounts[sortedOffices[0]].served }} served today</span>
                    <span class="flex items-center space-x-2">
                      <span class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                      <span>Live Updates</span>
                    </span>
                  </div>
                </div>

                <!-- SMALL CARDS (3 Offices Below - Full Width Stacked) -->
                <div 
                  v-for="office in sortedOffices.slice(1, 4)" 
                  :key="office"
                  class="queue-card-small w-full p-4 rounded-lg border cursor-pointer transition-all duration-300"
                  :class="getSmallCardClass(office)"
                  @click="selectOffice(office)"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <span class="text-2xl">{{ getOfficeEmoji(office) }}</span>
                      <span class="font-bold text-lg">{{ office }}</span>
                    </div>
                    <div class="flex items-center space-x-4">
                      <span class="text-xs px-3 py-1 rounded-full"
                        :class="getSmallWaitingBadgeClass(office)"
                      >
                        {{ queueCounts[office].waiting }} waiting
                      </span>
                      <span class="text-2xl font-bold">{{ queueCounts[office].current || '---' }}</span>
                    </div>
                  </div>
                </div>
              </TransitionGroup>
              
              <!-- System Stats -->
              <div class="mt-6 pt-4 border-t border-primary/10">
                <div class="flex justify-between text-sm">
                  <span class="text-secondary">Total Today:</span>
                  <span class="font-semibold text-primary-dark">{{ totalServedToday }} patients</span>
                </div>
                <div class="flex justify-between text-sm mt-2">
                  <span class="text-secondary">Avg. Wait Time:</span>
                  <span class="font-semibold text-primary-dark">15 minutes</span>
                </div>
              </div>
            </div>

            <!-- Recent Queues -->
            <div class="glass-card p-6">
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-bold text-primary-dark">Recent Queues</h3>
                <button 
                  @click="refreshData"
                  class="text-xs text-blue-600 hover:text-blue-800 transition-colors"
                  title="Refresh"
                >
                  🔄
                </button>
              </div>
              <div class="space-y-3 max-h-60 overflow-y-auto">
                <div 
                  v-for="queue in recentQueues.slice().reverse()" 
                  :key="queue.id"
                  class="p-3 border border-primary/10 rounded-lg hover:bg-primary/5 transition-colors"
                >
                  <div class="flex justify-between items-start">
                    <div>
                      <div class="font-semibold text-primary-dark">{{ queue.office }} - {{ queue.number }}</div>
                      <div class="text-xs text-secondary">{{ queue.patientName }}</div>
                    </div>
                    <div class="text-right">
                      <div class="text-xs text-secondary">{{ formatTime(queue.timestamp) }}</div>
                      <div class="text-xs px-2 py-1 rounded-full mt-1"
                        :class="{
                          'bg-green-100 text-green-800': queue.status === 'Serving',
                          'bg-yellow-100 text-yellow-800': queue.status === 'Waiting',
                          'bg-blue-100 text-blue-800': queue.status === 'Completed'
                        }"
                      >
                        {{ queue.status }}
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="recentQueues.length === 0" class="text-center py-4 text-secondary">
                  No recent queues
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Active Queue Ticket (Modal) -->
        <div 
          v-if="showQueueTicket" 
          class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          @click.self="showQueueTicket = false"
        >
          <div class="glass-card gradient-card p-8 max-w-md w-full animate-scale-in">
            <div class="text-center mb-6">
              <div class="w-16 h-16 mx-auto bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center mb-4">
                <span class="text-3xl text-green-600">✅</span>
              </div>
              <h3 class="text-2xl font-bold text-primary-dark mb-2">Queue Number Assigned!</h3>
              <p class="text-gray-600">Please wait for your number to be called</p>
            </div>
            
            <!-- Queue Ticket -->
            <div class="border-2 border-dashed border-primary/30 p-6 rounded-xl mb-6 bg-white/50">
              <div class="text-center">
                <div class="text-sm text-secondary mb-2">Riverside Medical Center</div>
                <div class="text-5xl font-bold text-primary-dark mb-2">{{ currentQueueTicket.number }}</div>
                <div class="text-lg font-semibold text-primary-dark mb-4">{{ currentQueueTicket.office }}</div>
                
                <div class="space-y-2 text-sm">
                  <div class="flex justify-between border-b border-primary/10 pb-2">
                    <span class="text-secondary">Patient:</span>
                    <span class="font-medium text-primary-dark">{{ currentQueueTicket.patientName }}</span>
                  </div>
                  <div class="flex justify-between border-b border-primary/10 pb-2">
                    <span class="text-secondary">Queue Time:</span>
                    <span class="font-medium text-primary-dark">{{ currentQueueTicket.time }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-secondary">Estimated Wait:</span>
                    <span class="font-medium text-primary-dark">{{ estimatedWaitTime }} minutes</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="text-center">
              <button 
                @click="printQueueTicket"
                class="btn-gradient-primary inline-flex items-center space-x-2 mb-3"
              >
                <span>🖨️</span>
                <span>Print Ticket</span>
              </button>
              <button 
                @click="showQueueTicket = false"
                class="glass-card px-6 py-2 border border-primary/20 hover:border-primary transition-colors w-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  </ThemeProvider>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ThemeProvider from '../components/Layout/ThemeProvider.vue'
import KioskNavigation from '../components/Layout/KioskNavigation.vue'

// State - Patient-facing kiosk only
const selectedOffice = ref('')
const showQueueTicket = ref(false)
const isAddingToQueue = ref(false)

const patientName = ref('')
const patientForm = ref({
  firstName: '',
  lastName: '',
  contact: '',
  purpose: ''
})

const currentQueueTicket = ref({
  number: '',
  office: '',
  patientName: '',
  time: ''
})

const currentTime = ref('')
const queues = ref([])
const lastDataUpdate = ref(Date.now())
const lastActivityOffice = ref('Admitting') // Track which office was last active

// Office configuration
const offices = ['Billing', 'Claims', 'Admitting', 'Cashier']

// Initialize queue counts with localStorage persistence
const initializeQueueCounts = () => {
  const saved = localStorage.getItem('rmciQueueCounts')
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch (e) {
      console.error('Failed to parse queue counts:', e)
    }
  }
  return {
    Billing: { current: 'B001', waiting: 3, served: 45 },
    Claims: { current: 'C005', waiting: 2, served: 32 },
    Admitting: { current: 'A003', waiting: 5, served: 67 },
    Cashier: { current: 'CS002', waiting: 1, served: 89 }
  }
}

const queueCounts = ref(initializeQueueCounts())

// Save queue counts to localStorage whenever they change
const saveQueueCounts = () => {
  localStorage.setItem('rmciQueueCounts', JSON.stringify(queueCounts.value))
  lastDataUpdate.value = Date.now()
}

// Save queues to localStorage
const saveQueues = () => {
  localStorage.setItem('rmciQueues', JSON.stringify(queues.value))
  lastDataUpdate.value = Date.now()
}

// Initialize recent queues
const recentQueues = ref([])

// Load all queues from localStorage including recent
const loadAllQueues = () => {
  // Load all queues
  const saved = localStorage.getItem('rmciQueues')
  if (saved) {
    try {
      queues.value = JSON.parse(saved)
    } catch (e) {
      console.error('Failed to parse queues:', e)
    }
  }
  
  // Load recent queues
  const savedRecent = localStorage.getItem('rmciRecentQueues')
  if (savedRecent) {
    try {
      recentQueues.value = JSON.parse(savedRecent)
    } catch (e) {
      console.error('Failed to parse recent queues:', e)
    }
  }

  // Load last activity office
  const savedLastActivity = localStorage.getItem('rmciLastActivityOffice')
  if (savedLastActivity && offices.includes(savedLastActivity)) {
    lastActivityOffice.value = savedLastActivity
  }
}

// Save recent queues to localStorage
const saveRecentQueues = () => {
  localStorage.setItem('rmciRecentQueues', JSON.stringify(recentQueues.value))
}

// Reset daily counts (call this when starting a new day)
const resetDailyCounts = () => {
  Object.keys(queueCounts.value).forEach(office => {
    queueCounts.value[office].waiting = 0
    queueCounts.value[office].served = 0
    const prefix = office.substring(0, 1).toUpperCase()
    queueCounts.value[office].current = `${prefix}000`
  })
  saveQueueCounts()
}

// Check if it's a new day and reset counts
const checkNewDay = () => {
  const lastDate = localStorage.getItem('rmciLastDate')
  const today = new Date().toDateString()
  if (lastDate !== today) {
    resetDailyCounts()
    localStorage.setItem('rmciLastDate', today)
  }
}

// Refresh data from localStorage (for sync with OfficeKiosk)
const refreshData = () => {
  // Load queue counts
  const savedCounts = localStorage.getItem('rmciQueueCounts')
  if (savedCounts) {
    try {
      queueCounts.value = JSON.parse(savedCounts)
    } catch (e) {
      console.error('Failed to parse queue counts:', e)
    }
  }
  
  // Load queues
  loadAllQueues()
  
  console.log('Data refreshed from localStorage')
}

// Listen for storage events (when OfficeKiosk updates data)
const handleStorageEvent = (event) => {
  if (event.key === 'rmciQueueCounts' || event.key === 'rmciQueues') {
    console.log('Storage event detected, refreshing data...')
    refreshData()
  }
}

// Sorted offices - most recently active first, then by waiting count
const sortedOffices = computed(() => {
  const lastAct = lastActivityOffice.value
  const others = offices.filter(o => o !== lastAct)
  
  // Sort remaining offices by waiting count (highest first)
  others.sort((a, b) => queueCounts.value[b].waiting - queueCounts.value[a].waiting)
  
  return [lastAct, ...others]
})

// Computed properties
const totalActiveQueues = computed(() => {
  return Object.values(queueCounts.value).reduce((sum, office) => sum + office.waiting, 0)
})

const totalServedToday = computed(() => {
  return Object.values(queueCounts.value).reduce((sum, office) => sum + office.served, 0)
})

const avgWaitTime = computed(() => {
  const totalWaiting = Object.values(queueCounts.value).reduce((sum, office) => sum + office.waiting, 0)
  return totalWaiting > 0 ? Math.round(totalWaiting * 5 / 4) : 15
})

const estimatedWaitTime = computed(() => {
  if (!selectedOffice.value) return 0
  const waiting = queueCounts.value[selectedOffice.value].waiting
  return waiting * 5 // 5 minutes per person
})

// Helper functions for card styling
const getOfficeEmoji = (office) => {
  const emojis = {
    Billing: '💰',
    Claims: '📋',
    Admitting: '🏥',
    Cashier: '💵'
  }
  return emojis[office] || '🏢'
}

const getOfficeBorderClass = (office) => {
  const classes = {
    Billing: 'border-blue-300 bg-blue-50',
    Claims: 'border-green-300 bg-green-50',
    Admitting: 'border-purple-300 bg-purple-50',
    Cashier: 'border-orange-300 bg-orange-50'
  }
  return classes[office] || 'border-gray-300 bg-gray-50'
}

const getOfficeTextClass = (office) => {
  const classes = {
    Billing: 'text-blue-600',
    Claims: 'text-green-600',
    Admitting: 'text-purple-600',
    Cashier: 'text-orange-600'
  }
  return classes[office] || 'text-gray-600'
}

const getBigCardClass = (office) => {
  const classes = {
    Billing: 'border-blue-400 bg-gradient-to-br from-blue-50 to-blue-100',
    Claims: 'border-green-400 bg-gradient-to-br from-green-50 to-green-100',
    Admitting: 'border-purple-400 bg-gradient-to-br from-purple-50 to-purple-100',
    Cashier: 'border-orange-400 bg-gradient-to-br from-orange-50 to-orange-100'
  }
  return classes[office] || 'border-gray-400 bg-gray-50'
}

const getSmallCardClass = (office) => {
  const classes = {
    Billing: 'border-blue-200 bg-blue-50 hover:border-blue-400',
    Claims: 'border-green-200 bg-green-50 hover:border-green-400',
    Admitting: 'border-purple-200 bg-purple-50 hover:border-purple-400',
    Cashier: 'border-orange-200 bg-orange-50 hover:border-orange-400'
  }
  return classes[office] || 'border-gray-200 bg-gray-50'
}

const getWaitingBadgeClass = (office) => {
  const waiting = queueCounts.value[office].waiting
  if (waiting < 5) return 'bg-green-200 text-green-800'
  if (waiting < 10) return 'bg-yellow-200 text-yellow-800'
  return 'bg-red-200 text-red-800'
}

const getSmallWaitingBadgeClass = (office) => {
  const waiting = queueCounts.value[office].waiting
  if (waiting < 5) return 'bg-green-100 text-green-700'
  if (waiting < 10) return 'bg-yellow-100 text-yellow-700'
  return 'bg-red-100 text-red-700'
}

// Methods
const selectOffice = (office) => {
  selectedOffice.value = office
}

const generateQueueNumber = (office) => {
  const prefix = office.substring(0, 1).toUpperCase()
  const count = queues.value.filter(q => q.office === office).length + 1
  return `${prefix}${count.toString().padStart(3, '0')}`
}

const addToQueue = () => {
  if (!selectedOffice.value) {
    alert('Please select an office first')
    return
  }

  isAddingToQueue.value = true

  // Generate queue number
  const queueNumber = generateQueueNumber(selectedOffice.value)
  
  // Create queue object
  const newQueue = {
    id: Date.now(),
    office: selectedOffice.value,
    number: queueNumber,
    patientName: patientName.value,
    contact: patientForm.value.contact,
    purpose: patientForm.value.purpose,
    timestamp: new Date(),
    status: 'Waiting'
  }

  // Add to queues
  queues.value.push(newQueue)
  recentQueues.value.push(newQueue)

  // Update queue counts
  queueCounts.value[selectedOffice.value].waiting += 1

  // Update last activity office (this office moves to top)
  lastActivityOffice.value = selectedOffice.value
  localStorage.setItem('rmciLastActivityOffice', selectedOffice.value)

  // Set current queue ticket
  currentQueueTicket.value = {
    number: queueNumber,
    office: selectedOffice.value,
    patientName: patientName.value,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  // Save to localStorage (sync with OfficeKiosk)
  saveQueues()
  saveQueueCounts()
  saveRecentQueues()

  // Show ticket
  setTimeout(() => {
    showQueueTicket.value = true
    isAddingToQueue.value = false
    
    // Reset form
    patientName.value = ''
    patientForm.value = {
      firstName: '',
      lastName: '',
      contact: '',
      purpose: ''
    }
  }, 500)
}

const printQueueTicket = () => {
  const printContent = `
    <div style="padding: 20px; text-align: center; font-family: Arial, sans-serif;">
      <h2 style="color: #1d4ed8;">Riverside Medical Center</h2>
      <h3 style="color: #333;">Queue Ticket</h3>
      <div style="font-size: 48px; font-weight: bold; margin: 20px 0; color: #1d4ed8;">
        ${currentQueueTicket.value.number}
      </div>
      <div style="font-size: 20px; margin: 10px 0; color: #333;">
        ${currentQueueTicket.value.office}
      </div>
      <div style="margin: 20px 0; border-top: 1px dashed #ccc; padding-top: 10px;">
        <p><strong>Patient:</strong> ${currentQueueTicket.value.patientName}</p>
        <p><strong>Time:</strong> ${currentQueueTicket.value.time}</p>
        <p><strong>Estimated Wait:</strong> ${estimatedWaitTime.value} minutes</p>
      </div>
      <p style="font-size: 12px; color: #666;">Thank you for choosing RMCI</p>
    </div>
  `
  
  const printWindow = window.open('', '_blank')
  printWindow.document.write(printContent)
  printWindow.document.close()
  printWindow.print()
}

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Update current time
const updateTime = () => {
  currentTime.value = new Date().toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit'
  })
}

// Lifecycle
let timeInterval = null
let refreshInterval = null

onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
  
  // Check for new day
  checkNewDay()
  
  // Load all data
  loadAllQueues()
  
  // Listen for storage events from other tabs (OfficeKiosk)
  window.addEventListener('storage', handleStorageEvent)
  
  // Auto-refresh data every 5 seconds (for sync)
  refreshInterval = setInterval(refreshData, 5000)
})

onUnmounted(() => {
  clearInterval(timeInterval)
  clearInterval(refreshInterval)
  window.removeEventListener('storage', handleStorageEvent)
})
</script>

<style scoped>
/* Queue number animation */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.queue-number {
  animation: pulse 2s infinite;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(37, 99, 235, 0.1);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: rgba(37, 99, 235, 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(37, 99, 235, 0.5);
}

/* Office reorder transition animations */
.office-reorder-move {
  transition: transform 0.5s ease;
}

.office-reorder-enter-active,
.office-reorder-leave-active {
  transition: all 0.5s ease;
}

.office-reorder-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}

.office-reorder-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

.office-reorder-leave-active {
  position: absolute;
}
</style>

