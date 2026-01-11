<template>
  <ThemeProvider :initial-theme="'light'" :show-animated-background="false">
    <div class="min-h-screen theme-container">
      <!-- Header -->
      <header class="gradient-nav glass-card sticky top-0 z-[var(--z-sticky)] py-4 border-b border-primary/10">
        <div class="max-w-6xl mx-auto px-4 sm:px-6">
          <div class="flex items-center justify-between">
            <!-- Brand -->
            <div class="flex items-center space-x-4">
              <div class="w-14 h-14 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                <span class="text-white font-bold text-2xl">RMCI</span>
              </div>
              <div>
                <h1 class="text-2xl md:text-3xl font-bold text-primary-dark">Riverside Medical Center</h1>
                <p class="text-sm md:text-base text-secondary font-medium">Office Queue Management • Staff Station</p>
              </div>
            </div>
            
            <!-- Navigation Links -->
            <div class="flex items-center space-x-3">
              <router-link 
                to="/kiosk"
                class="glass-card px-3 py-2 hover:bg-green-50 hover:text-green-600 transition-all duration-300 flex items-center space-x-2"
                title="Patient Kiosk"
              >
                <span>🏥</span>
                <span class="hidden sm:inline text-sm font-medium">Kiosk</span>
              </router-link>
              
              <router-link 
                to="/"
                class="glass-card px-3 py-2 hover:bg-purple-50 hover:text-purple-600 transition-all duration-300 flex items-center space-x-2"
                title="Main Login"
              >
                <span>🔐</span>
                <span class="hidden sm:inline text-sm font-medium">Login</span>
              </router-link>
              
              <button 
                v-if="currentUser"
                @click="handleLogout"
                class="glass-card px-3 py-2 hover:bg-red-50 hover:text-red-600 transition-all duration-300 flex items-center space-x-2"
                title="Logout"
              >
                <span>🚪</span>
                <span class="hidden sm:inline text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main class="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <!-- Login Screen -->
        <div v-if="!currentUser" class="flex items-center justify-center min-h-[70vh]">
          <div class="glass-card gradient-card p-8 max-w-md w-full animate-fade-in-up">
            <div class="text-center mb-6">
              <div class="w-16 h-16 mx-auto bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center mb-4">
                <span class="text-3xl">🔐</span>
              </div>
              <h2 class="text-2xl font-bold text-primary-dark">Staff Login</h2>
              <p class="text-gray-600 mt-2">Enter your credentials to access queue management</p>
            </div>
            
            <form @submit.prevent="handleLogin" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-primary-dark mb-2">Office</label>
                <select 
                  v-model="selectedOffice"
                  class="gradient-input w-full py-3"
                  required
                >
                  <option value="">Select Office</option>
                  <option value="Billing">Billing Office</option>
                  <option value="Claims">Claims Office</option>
                  <option value="Admitting">Admitting Office</option>
                  <option value="Cashier">Cashier Office</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-primary-dark mb-2">Username</label>
                <input 
                  v-model="username"
                  type="text" 
                  required
                  class="gradient-input w-full py-3"
                  placeholder="Enter your username"
                  autocomplete="username"
                >
              </div>
              
              <div>
                <label class="block text-sm font-medium text-primary-dark mb-2">Password</label>
                <input 
                  v-model="password"
                  type="password" 
                  required
                  class="gradient-input w-full py-3"
                  placeholder="Enter your password"
                  autocomplete="current-password"
                >
              </div>
              
              <div v-if="loginError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {{ loginError }}
              </div>
              
              <button 
                type="submit"
                class="btn-gradient-primary w-full py-4 text-lg"
                :disabled="isLoggingIn"
              >
                <span v-if="isLoggingIn">Logging in...</span>
                <span v-else>Login</span>
              </button>
            </form>
            
            <!-- Demo credentials hint -->
            <div class="mt-6 p-4 bg-blue-50 rounded-lg">
              <p class="text-sm font-medium text-blue-700 mb-2">Demo Credentials:</p>
              <div class="text-xs text-blue-600 space-y-1">
                <p><strong>Billing:</strong> billing1 / bill123</p>
                <p><strong>Claims:</strong> claims1 / claim123</p>
                <p><strong>Admitting:</strong> admit1 / admit123</p>
                <p><strong>Cashier:</strong> cashier1 / cash123</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Office Dashboard -->
        <div v-else class="space-y-6">
          <!-- Office Selector for switching offices -->
          <div class="glass-card p-4 animate-fade-in-up">
            <div class="flex items-center justify-between flex-wrap gap-4">
              <span class="text-sm font-medium text-secondary">Manage Office:</span>
              <div class="flex items-center space-x-4">
                <select 
                  v-model="currentUser.office"
                  @change="switchOffice"
                  class="gradient-input py-2 px-4 text-sm"
                >
                  <option value="Billing">Billing Office</option>
                  <option value="Claims">Claims Office</option>
                  <option value="Admitting">Admitting Office</option>
                  <option value="Cashier">Cashier Office</option>
                </select>
                <button 
                  @click="showAnalytics = !showAnalytics"
                  class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                  :class="showAnalytics ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
                >
                  📊 {{ showAnalytics ? 'Hide' : 'Show' }} Analytics
                </button>
              </div>
            </div>
          </div>

          <!-- Office Analytics Panel -->
          <div v-if="showAnalytics" class="animate-fade-in-up">
            <OfficeAnalytics :queue-counts="queueCounts" />
          </div>

          <!-- TOP CARD (Above): Current Office Now Serving -->
          <div 
            class="glass-card gradient-card p-8 animate-fade-in-up"
            :class="{ 'ring-4 ring-blue-400 ring-opacity-70 animate-call-highlight': isHighlighting }"
          >
            <!-- Staff Info Row -->
            <div class="flex items-center justify-between mb-6">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-bold text-xl">{{ currentUser.name.charAt(0) }}</span>
                </div>
                <div>
                  <div class="font-bold text-primary-dark text-lg">{{ currentUser.name }}</div>
                  <div class="text-sm text-secondary">{{ currentUser.office }} Staff</div>
                </div>
              </div>
              <div class="text-right">
                <div class="text-sm text-secondary">On Duty Since</div>
                <div class="font-semibold text-purple-600">{{ dutyStartTime }}</div>
              </div>
            </div>

            <!-- Now Serving Section -->
            <div class="text-center mb-6">
              <h3 class="text-xl font-bold text-primary-dark mb-2">Now Serving</h3>
              <div 
                class="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500"
                :class="{ 'animate-pulse-scale': isHighlighting }"
              >
                {{ currentQueueNumber || '---' }}
              </div>
            </div>

            <!-- Stats Row -->
            <div class="flex justify-center space-x-12 mb-6">
              <div class="text-center">
                <div class="text-sm text-secondary">Waiting</div>
                <div class="text-2xl font-bold text-yellow-600">{{ waitingCount }}</div>
              </div>
              <div class="text-center">
                <div class="text-sm text-secondary">Served Today</div>
                <div class="text-2xl font-bold text-green-600">{{ servedCount }}</div>
              </div>
              <div class="text-center">
                <div class="text-sm text-secondary">Avg Wait</div>
                <div class="text-2xl font-bold text-blue-600">{{ avgWaitTime }} min</div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                @click="callNextPatient"
                :disabled="waitingCount === 0"
                class="btn-gradient-primary px-8 py-4 text-xl"
                :class="{ 'opacity-50 cursor-not-allowed': waitingCount === 0 }"
              >
                <span class="mr-2">📢</span>
                Call Next Patient
              </button>

              <button
                @click="repeatCall"
                class="glass-card px-6 py-4 border border-primary/20 hover:border-primary transition-all duration-300 flex items-center space-x-2"
                :disabled="!currentQueueNumber || currentQueueNumber === '---'"
              >
                <span>🔁</span>
                <span>Repeat Call</span>
              </button>

              <button
                @click="refreshQueue"
                class="glass-card px-6 py-4 border border-primary/20 hover:border-blue-500 transition-all duration-300 flex items-center space-x-2"
                title="Refresh Queue Data"
              >
                <span>🔄</span>
                <span>Refresh</span>
              </button>

              <button
                @click="archiveAndResetQueues"
                class="glass-card px-6 py-4 border border-red-300 hover:border-red-500 hover:bg-red-50 transition-all duration-300 flex items-center space-x-2"
                title="Archive current data and reset all queues"
              >
                <span>📦</span>
                <span>Archive & Reset</span>
              </button>

              <!-- Voice Selection Buttons -->
              <div class="flex items-center space-x-2 ml-4">
                <span class="text-sm text-secondary font-medium">Voice:</span>
                <button
                  @click="selectedVoice = 'female'"
                  class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-1"
                  :class="selectedVoice === 'female' ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
                  title="Female Voice"
                >
                  <span>👩</span>
                  <span class="hidden sm:inline">Female</span>
                </button>
                <button
                  @click="selectedVoice = 'male'"
                  class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-1"
                  :class="selectedVoice === 'male' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
                  title="Male Voice"
                >
                  <span>👨</span>
                  <span class="hidden sm:inline">Male</span>
                </button>
              </div>
            </div>
          </div>

          <!-- BOTTOM CARDS (3 cards below): All Offices Queue Status with Auto-Reorder -->
          <div class="glass-card p-6 animate-fade-in-up">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-lg font-bold text-primary-dark">All Offices Queue Status</h4>
              <span class="text-xs text-secondary">Auto-sorted by waiting count</span>
            </div>
            
            <!-- Auto-Reordered Office Cards Grid (2x2) -->
            <TransitionGroup 
              name="office-card" 
              tag="div" 
              class="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div 
                v-for="(office, index) in sortedOffices" 
                :key="office.name"
                class="glass-card p-5 border-2 transition-all duration-500"
                :class="getOfficeCardClass(office.name, index)"
              >
                <!-- Office Header -->
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center space-x-3">
                    <div 
                      class="w-10 h-10 rounded-lg flex items-center justify-center"
                      :class="getOfficeIconClass(office.name)"
                    >
                      <span class="text-xl">{{ getOfficeEmoji(office.name) }}</span>
                    </div>
                    <div>
                      <div class="font-bold text-primary-dark">{{ office.name }}</div>
                      <div class="text-xs text-secondary">Queue #{{ office.current }}</div>
                    </div>
                  </div>
                  <div class="text-right">
                    <div class="text-xs px-2 py-1 rounded-full"
                      :class="{
                        'bg-green-100 text-green-800': office.waiting < 5,
                        'bg-yellow-100 text-yellow-800': office.waiting >= 5 && office.waiting < 10,
                        'bg-red-100 text-red-800': office.waiting >= 10
                      }"
                    >
                      {{ office.waiting }} waiting
                    </div>
                    <div class="text-xs text-secondary mt-1">#{{ index + 1 }}</div>
                  </div>
                </div>

                <!-- Office Stats -->
                <div class="flex justify-between items-center pt-3 border-t border-primary/10">
                  <div class="text-center">
                    <div class="text-lg font-bold" :class="getOfficeTextClass(office.name)">{{ office.current }}</div>
                    <div class="text-xs text-secondary">Serving</div>
                  </div>
                  <div class="text-center">
                    <div class="text-lg font-bold text-yellow-600">{{ office.waiting }}</div>
                    <div class="text-xs text-secondary">Waiting</div>
                  </div>
                  <div class="text-center">
                    <div class="text-lg font-bold text-green-600">{{ office.served }}</div>
                    <div class="text-xs text-secondary">Served</div>
                  </div>
                </div>

                <!-- Recent Activity Indicator -->
                <div v-if="office.hasRecentActivity" class="mt-2 pt-2 border-t border-primary/10">
                  <div class="flex items-center space-x-2 text-xs text-blue-600">
                    <span class="animate-pulse">●</span>
                    <span>Recently updated</span>
                  </div>
                </div>

                <!-- Archive Button for Office -->
                <div class="mt-2 pt-2 border-t border-primary/10 flex justify-end">
                  <button
                    @click="archiveAndResetOffice(office.name)"
                    class="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1 rounded transition-colors flex items-center space-x-1"
                    title="Archive and reset this office"
                  >
                    <span>📦</span>
                    <span>Archive</span>
                  </button>
                </div>
              </div>
            </TransitionGroup>
          </div>

          <!-- Waiting Queue List for Current Office -->
          <div class="glass-card p-6 animate-fade-in-up">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-lg font-bold text-primary-dark">{{ currentUser.office }} Waiting Queue</h4>
              <span class="text-xs text-secondary">Last updated: {{ lastUpdateTime }}</span>
            </div>
            
            <!-- Queue Table -->
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead>
                  <tr class="border-b border-primary/20">
                    <th class="text-left py-2 text-sm font-medium text-secondary">#</th>
                    <th class="text-left py-2 text-sm font-medium text-secondary">Queue</th>
                    <th class="text-left py-2 text-sm font-medium text-secondary">Patient</th>
                    <th class="text-left py-2 text-sm font-medium text-secondary hidden md:table-cell">Contact</th>
                    <th class="text-left py-2 text-sm font-medium text-secondary hidden lg:table-cell">Purpose</th>
                    <th class="text-left py-2 text-sm font-medium text-secondary">Wait</th>
                    <th class="text-left py-2 text-sm font-medium text-secondary">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr 
                    v-for="(queue, index) in waitingQueues" 
                    :key="queue.id"
                    class="border-b border-primary/10 hover:bg-primary/5 transition-colors"
                    :class="{ 'bg-blue-50/50': index === 0 }"
                  >
                    <td class="py-3">
                      <div 
                        class="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold"
                        :class="index === 0 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'"
                      >
                        {{ index + 1 }}
                      </div>
                    </td>
                    <td class="py-3">
                      <span class="font-bold text-lg text-primary-dark">{{ queue.number }}</span>
                    </td>
                    <td class="py-3">
                      <div class="font-medium text-primary-dark">{{ queue.patientName }}</div>
                    </td>
                    <td class="py-3 hidden md:table-cell">
                      <div class="text-sm text-secondary truncate max-w-[120px]" :title="queue.contact || ''">
                        {{ queue.contact || 'N/A' }}
                      </div>
                    </td>
                    <td class="py-3 hidden lg:table-cell">
                      <span 
                        class="text-xs px-2 py-1 rounded-full"
                        :class="getPurposeClass(queue.purpose)"
                      >
                        {{ queue.purpose || 'General' }}
                      </span>
                    </td>
                    <td class="py-3">
                      <div class="text-sm text-secondary">{{ formatWaitTime(queue.timestamp) }}</div>
                    </td>
                    <td class="py-3">
                      <div class="flex space-x-2">
                        <button 
                          @click="viewPatientDetails(queue)"
                          class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 transition-colors"
                          title="View Details"
                        >
                          👁️
                        </button>
                        <button 
                          @click="callSpecificPatient(queue)"
                          v-if="index === 0"
                          class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 transition-colors"
                          title="Call Now"
                        >
                          📢
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div v-if="waitingQueues.length === 0" class="text-center py-8">
              <div class="text-4xl mb-2">✅</div>
              <p class="text-gray-600">No patients waiting</p>
              <p class="text-sm text-secondary">All patients have been served!</p>
            </div>
          </div>

          <!-- Recently Served -->
          <div class="glass-card p-6">
            <h4 class="text-lg font-bold text-primary-dark mb-4">Recently Served</h4>
            <div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              <div 
                v-for="queue in recentServed.slice(0, 6)" 
                :key="queue.id"
                class="p-3 bg-green-50 rounded-lg text-center"
              >
                <div class="font-bold text-green-700">{{ queue.number }}</div>
                <div class="text-xs text-secondary truncate">{{ queue.patientName }}</div>
              </div>
              <div v-if="recentServed.length === 0" class="col-span-full text-center py-4 text-secondary">
                No patients served yet today
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Patient Details Modal -->
      <PatientDetailsModal 
        :show="showPatientModal" 
        :patient="selectedPatient"
        @close="closePatientModal"
        @call="handleCallFromModal"
        @complete="handleCompleteFromModal"
      />
    </div>
  </ThemeProvider>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ThemeProvider from '../components/Layout/ThemeProvider.vue'
import PatientDetailsModal from '../components/OfficeComponents/PatientDetailsModal.vue'
import OfficeAnalytics from '../components/common/OfficeAnalytics.vue'
import { 
  getStaffByCredentials, 
  setOfficeOnDuty, 
  getOfficeOnDuty, 
  clearOfficeOnDuty 
} from '../constants/staffCredentials.js'

// Patient Modal State
const showPatientModal = ref(false)
const selectedPatient = ref({})
const showAnalytics = ref(false)

// Voice preference state
const selectedVoice = ref('female') // 'male' or 'female'
const showVoiceSelector = ref(false)

// State
const currentUser = ref(null)
const selectedOffice = ref('')
const username = ref('')
const password = ref('')
const loginError = ref('')
const isLoggingIn = ref(false)
const currentTime = ref('')
const formattedDate = ref('')
const dutyStartTime = ref('')
const currentQueueNumber = ref('---')
const lastUpdateTime = ref('')
const queues = ref([])
const lastDataUpdate = ref(Date.now())
const isHighlighting = ref(false)

// Initialize queue counts from localStorage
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

// Save queue counts to localStorage
const saveQueueCounts = () => {
  localStorage.setItem('rmciQueueCounts', JSON.stringify(queueCounts.value))
  lastDataUpdate.value = Date.now()
}

// BroadcastChannel for real-time sync between OfficeKiosk and Kiosk tabs
const syncChannel = new BroadcastChannel('queue_sync_channel')

// Notify other tabs of data change
const notifyDataChange = () => {
  syncChannel.postMessage({
    type: 'queue_update',
    timestamp: Date.now()
  })
}

// Save queues to localStorage
const saveQueues = () => {
  localStorage.setItem('rmciQueues', JSON.stringify(queues.value))
  lastDataUpdate.value = Date.now()
  notifyDataChange()
}

// Load queues from localStorage (sync with Kiosk.vue)
const loadQueues = () => {
  const saved = localStorage.getItem('rmciQueues')
  if (saved) {
    try {
      queues.value = JSON.parse(saved)
      lastUpdateTime.value = new Date().toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
      })
      return true
    } catch (e) {
      console.error('Failed to parse queues:', e)
    }
  }
  return false
}

// Listen for storage events (when Kiosk.vue adds patients)
const handleStorageEvent = (event) => {
  if (event.key === 'rmciQueueCounts' || event.key === 'rmciQueues') {
    console.log('Storage event detected, refreshing queue data...')
    refreshQueue()
  }
}

// Computed
const waitingQueues = computed(() => {
  if (!currentUser.value) return []
  return queues.value.filter(
    q => q.office === currentUser.value.office && q.status === 'Waiting'
  ).sort((a, b) => a.timestamp - b.timestamp)
})

const waitingCount = computed(() => {
  if (!currentUser.value) return 0
  return queueCounts.value[currentUser.value.office]?.waiting || 0
})

const servedCount = computed(() => {
  if (!currentUser.value) return 0
  return queueCounts.value[currentUser.value.office]?.served || 0
})

const avgWaitTime = computed(() => {
  // Average wait time estimation
  return waitingCount.value * 5
})

const recentServed = computed(() => {
  if (!currentUser.value) return []
  return queues.value.filter(
    q => q.office === currentUser.value.office && q.status === 'Completed'
  ).sort((a, b) => b.timestamp - a.timestamp)
})

// Sorted offices for auto-reorder (highest waiting count first)
const sortedOffices = computed(() => {
  const offices = ['Billing', 'Claims', 'Admitting', 'Cashier']
  const now = Date.now()
  
  return offices.map(name => {
    const data = queueCounts.value[name] || { current: '---', waiting: 0, served: 0 }
    // Calculate recent activity based on queue updates
    const officeQueues = queues.value.filter(q => q.office === name)
    const lastUpdate = officeQueues.length > 0 
      ? Math.max(...officeQueues.map(q => new Date(q.timestamp).getTime()))
      : 0
    const hasRecentActivity = now - lastUpdate < 30000 // 30 seconds
    
    return {
      name,
      current: data.current || '---',
      waiting: data.waiting || 0,
      served: data.served || 0,
      hasRecentActivity
    }
  }).sort((a, b) => {
    // Sort by waiting count (highest first) - busiest offices move to top
    if (b.waiting !== a.waiting) {
      return b.waiting - a.waiting
    }
    // If waiting counts are equal, sort by recent activity
    if (a.hasRecentActivity !== b.hasRecentActivity) {
      return a.hasRecentActivity ? -1 : 1
    }
    return 0
  })
})

// Helper functions for office card styling
const getOfficeCardClass = (officeName, index) => {
  const baseClass = 'cursor-pointer hover:shadow-lg'
  
  // Highlight current staff's office
  if (currentUser.value && officeName === currentUser.value.office) {
    if (index === 0) {
      return `${baseClass} border-blue-500 bg-blue-50 ring-2 ring-blue-300`
    }
    return `${baseClass} border-blue-300 bg-blue-50/50`
  }
  
  // Position-based styling for other offices
  if (index === 0) return `${baseClass} border-green-500 bg-green-50 ring-2 ring-green-300`
  if (index === 1) return `${baseClass} border-yellow-500 bg-yellow-50 ring-2 ring-yellow-300`
  if (index === 2) return `${baseClass} border-orange-500 bg-orange-50 ring-2 ring-orange-300`
  return `${baseClass} border-gray-300 bg-gray-50`
}

const getOfficeIconClass = (officeName) => {
  const classes = {
    'Billing': 'bg-blue-100 text-blue-600',
    'Claims': 'bg-green-100 text-green-600',
    'Admitting': 'bg-purple-100 text-purple-600',
    'Cashier': 'bg-orange-100 text-orange-600'
  }
  return classes[officeName] || 'bg-gray-100 text-gray-600'
}

const getOfficeEmoji = (officeName) => {
  const emojis = {
    'Billing': '💰',
    'Claims': '📋',
    'Admitting': '🏥',
    'Cashier': '💵'
  }
  return emojis[officeName] || '📋'
}

const getOfficeTextClass = (officeName) => {
  const classes = {
    'Billing': 'text-blue-600',
    'Claims': 'text-green-600',
    'Admitting': 'text-purple-600',
    'Cashier': 'text-orange-600'
  }
  return classes[officeName] || 'text-gray-600'
}

// Methods
const handleLogin = async () => {
  loginError.value = ''
  isLoggingIn.value = true
  
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const staff = getStaffByCredentials(username.value, password.value)
    
    if (!staff) {
      loginError.value = 'Invalid username or password'
      isLoggingIn.value = false
      return
    }
    
    // Check if staff office matches selected office
    if (selectedOffice.value && staff.office !== selectedOffice.value) {
      loginError.value = `You are not assigned to ${selectedOffice.value}. Please select ${staff.office}.`
      isLoggingIn.value = false
      return
    }
    
    // Set as on duty
    const onDuty = setOfficeOnDuty(staff)
    currentUser.value = onDuty
    
    // Load current queue number for this office
    if (queueCounts.value[staff.office]) {
      currentQueueNumber.value = queueCounts.value[staff.office].current || '---'
    }
    
    // Set duty start time
    dutyStartTime.value = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    
    // Load queue data for this office immediately
    refreshQueue()
    
    // Clear form
    username.value = ''
    password.value = ''
    selectedOffice.value = ''
    
  } catch (error) {
    loginError.value = 'An error occurred. Please try again.'
  }
  
  isLoggingIn.value = false
}

const handleLogout = () => {
  clearOfficeOnDuty()
  currentUser.value = null
  dutyStartTime.value = ''
  currentQueueNumber.value = '---'
}

const switchOffice = () => {
  // Update the on-duty staff office
  if (currentUser.value) {
    setOfficeOnDuty(currentUser.value)
    // Refresh queue data for new office
    refreshQueue()
    if (queueCounts.value[currentUser.value.office]) {
      currentQueueNumber.value = queueCounts.value[currentUser.value.office].current || '---'
    }
  }
}

const refreshQueue = () => {
  // Reload queues from localStorage (sync with Kiosk.vue)
  const queuesLoaded = loadQueues()
  
  // Reload queue counts
  const savedCounts = localStorage.getItem('rmciQueueCounts')
  if (savedCounts) {
    try {
      queueCounts.value = JSON.parse(savedCounts)
      if (currentUser.value) {
        currentQueueNumber.value = queueCounts.value[currentUser.value.office]?.current || '---'
      }
    } catch (e) {
      console.error('Failed to parse queue counts:', e)
    }
  }
  
  if (queuesLoaded) {
    console.log('Queue data refreshed from Kiosk')
  }
}

const saveData = () => {
  localStorage.setItem('rmciQueues', JSON.stringify(queues.value))
  localStorage.setItem('rmciQueueCounts', JSON.stringify(queueCounts.value))
  notifyDataChange()
}

// Trigger highlight animation on center card
const triggerHighlight = () => {
  isHighlighting.value = true
  setTimeout(() => {
    isHighlighting.value = false
  }, 2000)
}

const callNextPatient = () => {
  if (!currentUser.value || waitingCount.value === 0) return
  
  const waiting = waitingQueues.value
  if (waiting.length === 0) return
  
  const nextQueue = waiting[0]
  
  // Update queue status to Serving
  const queueIndex = queues.value.findIndex(q => q.id === nextQueue.id)
  if (queueIndex !== -1) {
    queues.value[queueIndex].status = 'Serving'
  }
  
  // Update current serving number
  currentQueueNumber.value = nextQueue.number
  queueCounts.value[currentUser.value.office].current = nextQueue.number
  
  // Save to localStorage (sync with Kiosk)
  saveData()
  
  // Play notification sound
  playNotificationSound()
  
  // Announce queue number via speech
  speakQueueNumber(nextQueue.number, currentUser.value.office)
  
  // Trigger highlight animation on center card
  triggerHighlight()
}

const repeatCall = () => {
  if (!currentQueueNumber.value || currentQueueNumber.value === '---') return
  
  // Show notification or play sound again
  playNotificationSound()
  
  // Announce queue number via speech
  speakQueueNumber(currentQueueNumber.value, currentUser.value.office)
  
  // Trigger highlight animation on center card
  triggerHighlight()
}

const completeCurrentPatient = () => {
  if (!currentUser.value || !currentQueueNumber.value) return
  
  // Find the currently serving queue
  const servingQueue = queues.value.find(
    q => q.office === currentUser.value.office && q.status === 'Serving'
  )
  
  if (servingQueue) {
    const queueIndex = queues.value.findIndex(q => q.id === servingQueue.id)
    if (queueIndex !== -1) {
      queues.value[queueIndex].status = 'Completed'
      
      // Update counts
      queueCounts.value[currentUser.value.office].waiting = Math.max(0, queueCounts.value[currentUser.value.office].waiting - 1)
      queueCounts.value[currentUser.value.office].served += 1
      
      // Save to localStorage (sync with Kiosk)
      saveData()
      
      // Move to next waiting patient automatically
      const nextWaiting = waitingQueues.value[0]
      if (nextWaiting) {
        callNextPatient()
      } else {
        currentQueueNumber.value = '---'
      }
    }
  }
}

// Archive and reset a specific office
const archiveAndResetOffice = (officeName) => {
  if (!confirm(`Are you sure you want to archive and reset ${officeName}? This will clear all waiting patients for this office.`)) {
    return
  }
  
  // Get current date for archive record
  const now = new Date()
  const archiveDate = now.toISOString().split('T')[0]
  
  // Get existing archive
  const existingArchive = localStorage.getItem('rmciArchive')
  let archive = existingArchive ? JSON.parse(existingArchive) : {}
  
  // Archive this office's current state
  if (!archive[archiveDate]) {
    archive[archiveDate] = {}
  }
  
  // Get office queues to archive
  const officeQueues = queues.value.filter(q => q.office === officeName)
  const officeQueueCounts = queueCounts.value[officeName]
  
  archive[archiveDate][officeName] = {
    timestamp: now.toISOString(),
    queues: officeQueues,
    counts: { ...officeQueueCounts }
  }
  
  // Save archive
  localStorage.setItem('rmciArchive', JSON.stringify(archive))
  
  // Remove this office's queues from active queues
  queues.value = queues.value.filter(q => q.office !== officeName)
  
  // Reset this office's counts
  queueCounts.value[officeName] = {
    current: getNextQueueNumber(officeName),
    waiting: 0,
    served: officeQueueCounts ? officeQueueCounts.served : 0
  }
  
  // Save to localStorage
  saveData()
  
  alert(`${officeName} has been archived and reset.`)
}

// Get next queue number for an office
const getNextQueueNumber = (officeName) => {
  const prefixes = {
    'Billing': 'B',
    'Claims': 'C',
    'Admitting': 'A',
    'Cashier': 'CS'
  }
  const prefix = prefixes[officeName] || 'Q'
  
  // Generate next number based on served count + 1
  const currentServed = queueCounts.value[officeName]?.served || 0
  return `${prefix}${String(currentServed + 1).padStart(3, '0')}`
}

// Archive and reset all queues (existing function)
const archiveAndResetQueues = () => {
  if (!confirm('Are you sure you want to archive all queue data and reset? This cannot be undone.')) {
    return
  }
  
  // Get current date for archive record
  const now = new Date()
  const archiveDate = now.toISOString().split('T')[0]
  
  // Get existing archive
  const existingArchive = localStorage.getItem('rmciArchive')
  let archive = existingArchive ? JSON.parse(existingArchive) : {}
  
  // Archive all offices' current state
  archive[archiveDate] = {
    timestamp: now.toISOString(),
    allQueues: [...queues.value],
    counts: JSON.parse(JSON.stringify(queueCounts.value))
  }
  
  // Save archive
  localStorage.setItem('rmciArchive', JSON.stringify(archive))
  
  // Clear all active queues
  queues.value = []
  
  // Reset all office counts
  queueCounts.value = {
    Billing: { current: 'B001', waiting: 0, served: 0 },
    Claims: { current: 'C001', waiting: 0, served: 0 },
    Admitting: { current: 'A001', waiting: 0, served: 0 },
    Cashier: { current: 'CS001', waiting: 0, served: 0 }
  }
  
  // Reset current queue number
  currentQueueNumber.value = '---'
  
  // Save to localStorage
  saveData()
  
  alert('All queue data has been archived and queues have been reset.')
}

const formatWaitTime = (timestamp) => {
  const waitMs = Date.now() - new Date(timestamp).getTime()
  const waitMinutes = Math.floor(waitMs / 60000)
  
  if (waitMinutes < 1) return 'Just now'
  if (waitMinutes === 1) return '1 min ago'
  return `${waitMinutes} mins ago`
}

const getPurposeClass = (purpose) => {
  const classes = {
    'Consultation': 'bg-blue-100 text-blue-700',
    'Follow-up': 'bg-green-100 text-green-700',
    'Payment': 'bg-yellow-100 text-yellow-700',
    'Inquiry': 'bg-purple-100 text-purple-700',
    'General': 'bg-gray-100 text-gray-700'
  }
  return classes[purpose] || classes['General']
}

const playNotificationSound = () => {
  // Create a simple notification sound using Web Audio API
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = 800
    oscillator.type = 'sine'
    gainNode.gain.value = 0.3
    
    oscillator.start()
    
    // Play two beeps
    setTimeout(() => {
      oscillator.frequency.value = 1000
    }, 200)
    
    setTimeout(() => {
      oscillator.stop()
      audioContext.close()
    }, 400)
  } catch (e) {
    // Audio not supported, silently fail
  }
}

// Text-to-Speech function - now repeats twice and supports voice selection
const speakQueueNumber = (queueNumber, office) => {
  if (!queueNumber || queueNumber === '---') return
  
  // Check if browser supports speech synthesis
  if (!('speechSynthesis' in window)) {
    console.log('Speech synthesis not supported')
    return
  }
  
  // Cancel any ongoing speech
  window.speechSynthesis.cancel()
  
  // Create speech message
  const message = `${office} office, queue number ${queueNumber}, please proceed to the counter.`
  
  // Get available voices
  const voices = window.speechSynthesis.getVoices()
  
  let selectedVoiceObj = null
  
  if (selectedVoice.value === 'female') {
    // Prefer female voices (Microsoft Zira, Google US English, etc.)
    selectedVoiceObj = voices.find(voice => 
      voice.lang.startsWith('en') && (
        voice.name.includes('Zira') ||
        voice.name.includes('Samantha') ||
        voice.name.includes('Karen') ||
        voice.name.includes('Susan') ||
        voice.name.includes('Female') ||
        voice.name.includes('Victoria') ||
        voice.name.includes('English United States Female')
      )
    )
  } else {
    // Prefer male voices (Microsoft David, Google US English, etc.)
    selectedVoiceObj = voices.find(voice => 
      voice.lang.startsWith('en') && (
        voice.name.includes('David') ||
        voice.name.includes('Daniel') ||
        voice.name.includes('Male') ||
        voice.name.includes('English United States Male') ||
        voice.name.includes('James') ||
        voice.name.includes('John') ||
        voice.name.includes('Tom')
      )
    )
  }
  
  // Fall back to any English voice
  const englishVoice = voices.find(voice => voice.lang.startsWith('en'))
  
  // Final fallback to any available voice
  const fallbackVoice = voices[0]
  
  // Function to speak once
  const speakOnce = () => {
    const utterance = new SpeechSynthesisUtterance(message)
    
    // Set voice properties
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 1
    
    // Set the selected voice
    if (selectedVoiceObj) {
      utterance.voice = selectedVoiceObj
    } else if (englishVoice) {
      utterance.voice = englishVoice
    } else if (fallbackVoice) {
      utterance.voice = fallbackVoice
    }
    
    // Speak the message
    window.speechSynthesis.speak(utterance)
  }
  
  // Speak twice with a small delay between
  speakOnce()
  setTimeout(() => {
    speakOnce()
  }, 1500) // 1.5 second delay between repetitions
}

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit'
  })
  formattedDate.value = now.toLocaleDateString([], { 
    weekday: 'long',
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  })
}

// Patient Modal Methods
const viewPatientDetails = (queue) => {
  selectedPatient.value = queue
  showPatientModal.value = true
}

const closePatientModal = () => {
  showPatientModal.value = false
  selectedPatient.value = {}
}

const handleCallFromModal = (patient) => {
  closePatientModal()
  callSpecificPatient(patient)
}

const handleCompleteFromModal = (patient) => {
  closePatientModal()
  // Find and complete the patient
  const queueIndex = queues.value.findIndex(q => q.id === patient.id)
  if (queueIndex !== -1) {
    queues.value[queueIndex].status = 'Completed'
    queueCounts.value[currentUser.value.office].waiting = Math.max(0, queueCounts.value[currentUser.value.office].waiting - 1)
    queueCounts.value[currentUser.value.office].served += 1
    saveData()
  }
}

const callSpecificPatient = (queue) => {
  // Update queue status to Serving
  const queueIndex = queues.value.findIndex(q => q.id === queue.id)
  if (queueIndex !== -1) {
    queues.value[queueIndex].status = 'Serving'
  }
  
  // Update current serving number
  currentQueueNumber.value = queue.number
  queueCounts.value[currentUser.value.office].current = queue.number
  
  // Save to localStorage (sync with Kiosk)
  saveData()
  
  // Play notification sound
  playNotificationSound()
  
  // Announce queue number via speech
  speakQueueNumber(queue.number, currentUser.value.office)
  
  // Trigger highlight animation on center card
  triggerHighlight()
}

// Lifecycle
let timeInterval = null
let refreshInterval = null
let storageEventListener = null

onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
  
  // Listen for storage events from Kiosk.vue FIRST before loading data
  window.addEventListener('storage', handleStorageEvent)
  
  // Load queue data from localStorage (sync with Kiosk)
  loadQueues()
  
  // Auto-refresh queue data every 2 seconds (faster for staff responsiveness)
  refreshInterval = setInterval(refreshQueue, 2000)
  
  // Check if there's already a user logged in
  const onDuty = getOfficeOnDuty()
  if (onDuty) {
    currentUser.value = onDuty
    dutyStartTime.value = new Date(onDuty.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    
    if (queueCounts.value[onDuty.office]) {
      currentQueueNumber.value = queueCounts.value[onDuty.office].current || '---'
    }
    
    // Force refresh after restore session
    refreshQueue()
  }
})

onUnmounted(() => {
  if (timeInterval) clearInterval(timeInterval)
  if (refreshInterval) clearInterval(refreshInterval)
  window.removeEventListener('storage', handleStorageEvent)
  syncChannel.close()
})
</script>

<style scoped>
/* Animation for call highlight - ring effect */
@keyframes call-highlight {
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
    transform: scale(1);
  }
  25% {
    box-shadow: 0 0 0 20px rgba(59, 130, 246, 0);
    transform: scale(1.02);
  }
  50% {
    box-shadow: 0 0 0 40px rgba(59, 130, 246, 0);
    transform: scale(1);
  }
  75% {
    box-shadow: 0 0 0 60px rgba(59, 130, 246, 0);
    transform: scale(1.02);
  }
  100% {
    box-shadow: 0 0 0 80px rgba(59, 130, 246, 0);
    transform: scale(1);
  }
}

.animate-call-highlight {
  animation: call-highlight 2s ease-out;
}

/* Animation for pulse scale effect on queue number */
@keyframes pulse-scale {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.animate-pulse-scale {
  animation: pulse-scale 0.5s ease-in-out;
}

/* Pulse animation */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.animate-pulse {
  animation: pulse 0.5s ease-in-out;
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

/* Office Card Transition Animations */
.office-card-move,
.office-card-enter-active,
.office-card-leave-active {
  transition: all 0.5s ease;
}

.office-card-enter-from,
.office-card-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

.office-card-leave-active {
  position: absolute;
}
</style>

