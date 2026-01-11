<template>
  <div class="medicine-alarm">
    <!-- Alarm Status Indicator (when alarm is active) -->
    <div v-if="isAlarmActive" class="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white py-2 px-4 animate-pulse">
      <div class="flex items-center justify-center gap-3">
        <svg class="w-6 h-6 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
        </svg>
        <span class="font-bold">🔔 MEDICATION ALERT - {{ pendingMedications.length }} medication(s) due!</span>
        <button @click="openFullscreenAlarm" class="bg-white text-red-600 px-3 py-1 rounded-full text-sm font-bold hover:bg-red-100">
          VIEW NOW
        </button>
      </div>
    </div>

    <!-- Fullscreen Alarm Overlay -->
    <Teleport to="body">
      <Transition name="alarm-fade">
        <div v-if="showFullscreenAlarm" class="fixed inset-0 z-[9999] overflow-hidden">
          <!-- Animated Background -->
          <div 
            class="absolute inset-0 transition-colors duration-300"
            :class="{
              'bg-red-600': alarmLevel === 'critical',
              'bg-orange-500': alarmLevel === 'warning',
              'bg-yellow-500': alarmLevel === 'normal'
            }"
          >
            <!-- Flashing Pattern -->
            <div class="absolute inset-0 animate-flash bg-white/20"></div>
          </div>

          <!-- Alarm Content -->
          <div class="relative z-10 h-full flex flex-col items-center justify-center p-4 text-white">
            <!-- Close Button -->
            <button 
              @click="closeFullscreenAlarm"
              class="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <!-- Big Bell Icon with Animation -->
            <div class="mb-8">
              <div class="relative">
                <div class="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl">
                  <svg class="w-20 h-20 animate-bounce" :class="{ 'animate-ping': alarmLevel === 'critical' }" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                <!-- Pulse Ring -->
                <div class="absolute -inset-4 border-4 border-white/50 rounded-full animate-ping"></div>
              </div>
            </div>

            <!-- Alert Title -->
            <h1 class="text-4xl md:text-6xl font-bold text-center mb-4 drop-shadow-lg">
              🔔 TIME TO TAKE YOUR MEDICATION
            </h1>

            <!-- Countdown Timer -->
            <div class="mb-8 text-center">
              <p class="text-xl mb-2">Overdue by</p>
              <div class="text-5xl md:text-7xl font-mono font-bold drop-shadow-lg">
                {{ overdueDuration }}
              </div>
            </div>

            <!-- Medication Cards -->
            <div class="max-w-2xl w-full space-y-4 mb-8 max-h-96 overflow-y-auto">
              <div 
                v-for="med in pendingMedications" 
                :key="med.id"
                class="bg-white/90 rounded-xl p-4 text-gray-800 shadow-xl"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-4">
                    <div class="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-3xl">
                      💊
                    </div>
                    <div>
                      <h3 class="text-2xl font-bold">{{ med.name }}</h3>
                      <p class="text-lg text-gray-600">{{ med.dosage }} - {{ med.frequency }}</p>
                      <p class="text-sm text-gray-500">Scheduled: {{ med.scheduledTime }}</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <span 
                      class="text-2xl font-bold"
                      :class="{
                        'text-red-600': med.overdueMinutes > 60,
                        'text-orange-600': med.overdueMinutes > 30 && med.overdueMinutes <= 60,
                        'text-yellow-600': med.overdueMinutes <= 30
                      }"
                    >
                      {{ med.overdueMinutes }}m late
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-wrap justify-center gap-4">
              <!-- Take Medication Button -->
              <button 
                @click="takeAllMedications"
                class="bg-green-500 hover:bg-green-600 text-white text-2xl font-bold py-6 px-12 rounded-2xl shadow-2xl transition-all transform hover:scale-105 flex items-center gap-3"
              >
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                TAKE ALL MEDICATIONS
              </button>

              <!-- Snooze Buttons -->
              <div class="flex gap-2">
                <button 
                  v-for="snoozeTime in snoozeOptions" 
                  :key="snoozeTime"
                  @click="snoozeAlarm(snoozeTime)"
                  class="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all transform hover:scale-105"
                >
                  Snooze {{ snoozeTime }}m
                </button>
              </div>

              <!-- Skip Button -->
              <button 
                @click="skipAllMedications"
                class="bg-gray-500 hover:bg-gray-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105"
              >
                Skip for Now
              </button>
            </div>

            <!-- Alarm Settings Info -->
            <div class="mt-8 text-white/80 text-center">
              <p class="text-sm">
                Alarm Pattern: <span class="font-bold">{{ alarmPatternName }}</span> | 
                Volume: <span class="font-bold">{{ volume }}%</span> | 
                Escalation: <span class="font-bold">{{ escalationEnabled ? 'ON' : 'OFF' }}</span>
              </p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Settings Panel -->
    <div class="bg-white rounded-lg shadow-md p-6 mt-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-xl font-semibold text-gray-800">🔔 Alarm Settings</h3>
        <button 
          @click="testAlarm"
          class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Test Alarm
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Sound Toggle -->
        <div class="bg-gray-50 rounded-lg p-4">
          <label class="flex items-center justify-between cursor-pointer">
            <span class="font-medium text-gray-700">Sound Enabled</span>
            <button 
              @click="toggleSound"
              class="relative w-14 h-7 rounded-full transition-colors"
              :class="soundEnabled ? 'bg-green-500' : 'bg-gray-300'"
            >
              <span 
                class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform"
                :class="soundEnabled ? 'left-8' : 'left-1'"
              ></span>
            </button>
          </label>
        </div>

        <!-- Alarm Pattern -->
        <div class="bg-gray-50 rounded-lg p-4">
          <label class="block font-medium text-gray-700 mb-2">Alarm Pattern</label>
          <select 
            v-model="selectedPattern" 
            @change="updatePattern"
            class="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="standard">Standard Bell</option>
            <option value="siren">Siren</option>
            <option value="emergency">Emergency</option>
            <option value="gentle">Gentle Chime</option>
          </select>
        </div>

        <!-- Volume Control -->
        <div class="bg-gray-50 rounded-lg p-4">
          <label class="block font-medium text-gray-700 mb-2">
            Volume: {{ volume }}%
          </label>
          <input 
            type="range" 
            v-model.number="volume" 
            min="0" 
            max="100" 
            class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          >
        </div>

        <!-- Snooze Duration -->
        <div class="bg-gray-50 rounded-lg p-4">
          <label class="block font-medium text-gray-700 mb-2">Default Snooze</label>
          <select 
            v-model="defaultSnoozeTime" 
            class="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="5">5 minutes</option>
            <option value="10">10 minutes</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
          </select>
        </div>
      </div>

      <!-- Advanced Settings -->
      <div class="mt-6 pt-6 border-t border-gray-200">
        <button 
          @click="showAdvancedSettings = !showAdvancedSettings"
          class="flex items-center gap-2 text-gray-600 hover:text-gray-800"
        >
          <svg 
            class="w-5 h-5 transition-transform" 
            :class="{ 'rotate-180': showAdvancedSettings }"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
          Advanced Settings
        </button>

        <div v-if="showAdvancedSettings" class="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Escalation -->
          <div class="bg-gray-50 rounded-lg p-4">
            <label class="flex items-center justify-between cursor-pointer">
              <span class="font-medium text-gray-700">Escalate Volume</span>
              <button 
                @click="toggleEscalation"
                class="relative w-14 h-7 rounded-full transition-colors"
                :class="escalationEnabled ? 'bg-green-500' : 'bg-gray-300'"
              >
                <span 
                  class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform"
                  :class="escalationEnabled ? 'left-8' : 'left-1'"
                ></span>
              </button>
            </label>
            <p class="text-xs text-gray-500 mt-1">Automatically increase volume over time</p>
          </div>

          <!-- Browser Notifications -->
          <div class="bg-gray-50 rounded-lg p-4">
            <label class="flex items-center justify-between cursor-pointer">
              <span class="font-medium text-gray-700">Browser Notifications</span>
              <button 
                @click="toggleBrowserNotifications"
                class="relative w-14 h-7 rounded-full transition-colors"
                :class="browserNotificationsEnabled ? 'bg-green-500' : 'bg-gray-300'"
              >
                <span 
                  class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform"
                  :class="browserNotificationsEnabled ? 'left-8' : 'left-1'"
                ></span>
              </button>
            </label>
            <p class="text-xs text-gray-500 mt-1">{{ browserNotificationsEnabled ? 'Enabled' : 'Disabled' }}</p>
          </div>

          <!-- Quiet Hours -->
          <div class="bg-gray-50 rounded-lg p-4">
            <label class="block font-medium text-gray-700 mb-2">Quiet Hours</label>
            <div class="flex items-center gap-2">
              <input 
                type="time" 
                v-model="quietHoursStart" 
                class="p-2 border border-gray-300 rounded-lg"
              >
              <span class="text-gray-500">to</span>
              <input 
                type="time" 
                v-model="quietHoursEnd" 
                class="p-2 border border-gray-300 rounded-lg"
              >
            </div>
          </div>

          <!-- Max Snooze Count -->
          <div class="bg-gray-50 rounded-lg p-4">
            <label class="block font-medium text-gray-700 mb-2">Max Snooze Count</label>
            <input 
              type="number" 
              v-model.number="maxSnoozeCount" 
              min="0" 
              max="10"
              class="w-full p-2 border border-gray-300 rounded-lg"
            >
            <p class="text-xs text-gray-500 mt-1">0 = Unlimited</p>
          </div>

          <!-- Early Warning -->
          <div class="bg-gray-50 rounded-lg p-4">
            <label class="block font-medium text-gray-700 mb-2">Early Warning (minutes before)</label>
            <input 
              type="number" 
              v-model.number="earlyWarningMinutes" 
              min="0" 
              max="60"
              class="w-full p-2 border border-gray-300 rounded-lg"
            >
          </div>

          <!-- Auto Notify Caregiver -->
          <div class="bg-gray-50 rounded-lg p-4">
            <label class="flex items-center justify-between cursor-pointer">
              <span class="font-medium text-gray-700">Auto-notify Caregiver</span>
              <button 
                @click="toggleAutoNotifyCaregiver"
                class="relative w-14 h-7 rounded-full transition-colors"
                :class="autoNotifyCaregiver ? 'bg-green-500' : 'bg-gray-300'"
              >
                <span 
                  class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform"
                  :class="autoNotifyCaregiver ? 'left-8' : 'left-1'"
                ></span>
              </button>
            </label>
            <p class="text-xs text-gray-500 mt-1">After {{ autoNotifyDelay }} min of missing dose</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';

// Props
const props = defineProps({
  medications: {
    type: Array,
    default: () => []
  },
  patientId: {
    type: String,
    default: ''
  }
});

// Emits
const emit = defineEmits(['medication-taken', 'medication-skipped', 'alarm-triggered']);

// State
const soundEnabled = ref(true)
const volume = ref(80)
const selectedPattern = ref('siren')
const defaultSnoozeTime = ref(5)
const showFullscreenAlarm = ref(false)
const isAlarmActive = ref(false)
const alarmLevel = ref('normal') // normal, warning, critical
const showAdvancedSettings = ref(false)
const escalationEnabled = ref(true)
const browserNotificationsEnabled = ref(false)
const quietHoursStart = ref('22:00')
const quietHoursEnd = ref('07:00')
const maxSnoozeCount = ref(3)
const earlyWarningMinutes = ref(5)
const autoNotifyCaregiver = ref(false)
const autoNotifyDelay = ref(15)
const snoozeCount = ref(0)
const snoozeOptions = [5, 10, 15, 30]

// Audio context
let audioContext = null
let alarmTimeoutId = null
let alarmIntervalId = null
let currentAlarmOscillator = null

// Computed
const pendingMedications = computed(() => {
  return props.medications.filter(med => {
    // Check if medication is due or overdue
    const now = new Date()
    const scheduledTime = new Date(med.scheduledDateTime)
    const overdueMinutes = Math.floor((now - scheduledTime) / (1000 * 60))
    
    return med.status === 'pending' || med.status === 'overdue' || overdueMinutes >= 0
  }).map(med => {
    const now = new Date()
    const scheduledTime = new Date(med.scheduledDateTime)
    const overdueMinutes = Math.floor((now - scheduledTime) / (1000 * 60))
    
    return {
      ...med,
      overdueMinutes: Math.max(0, overdueMinutes),
      scheduledTime: formatTime(med.scheduledDateTime)
    }
  }).sort((a, b) => b.overdueMinutes - a.overdueMinutes)
})

const overdueDuration = computed(() => {
  if (pendingMedications.value.length === 0) return '0:00'
  
  const maxOverdue = Math.max(...pendingMedications.value.map(m => m.overdueMinutes))
  const hours = Math.floor(maxOverdue / 60)
  const minutes = maxOverdue % 60
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }
  return `${minutes}m`
})

const alarmPatternName = computed(() => {
  const patterns = {
    standard: '🔔 Standard Bell',
    siren: '🚨 Siren Alert',
    emergency: '⚠️ Emergency',
    gentle: '✨ Gentle Chime'
  }
  return patterns[selectedPattern.value] || 'Standard Bell'
})

// Methods
const formatTime = (dateTime) => {
  if (!dateTime) return 'Not scheduled'
  const date = new Date(dateTime)
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

const initAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioContext
}

const playAlarmSound = () => {
  if (!soundEnabled.value) return
  
  // Check quiet hours
  if (isInQuietHours()) return
  
  try {
    const ctx = initAudioContext()
    const currentVolume = volume.value / 100
    
    // Create oscillators based on pattern
    switch (selectedPattern.value) {
      case 'siren':
        playSiren(ctx, currentVolume)
        break
      case 'emergency':
        playEmergency(ctx, currentVolume)
        break
      case 'gentle':
        playGentle(ctx, currentVolume)
        break
      default:
        playStandardBell(ctx, currentVolume)
    }
  } catch (error) {
    console.error('Error playing alarm:', error)
  }
}

const playStandardBell = (ctx, volume) => {
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)
  
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(880, ctx.currentTime) // A5
  oscillator.frequency.setValueAtTime(1760, ctx.currentTime + 0.15) // A6
  oscillator.frequency.setValueAtTime(880, ctx.currentTime + 0.3) // A5
  
  gainNode.gain.setValueAtTime(volume * 0.5, ctx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4)
  
  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + 0.4)
}

const playSiren = (ctx, volume) => {
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)
  
  oscillator.type = 'sawtooth'
  oscillator.frequency.setValueAtTime(600, ctx.currentTime)
  oscillator.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.3)
  oscillator.frequency.linearRampToValueAtTime(600, ctx.currentTime + 0.6)
  oscillator.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.9)
  
  gainNode.gain.setValueAtTime(volume * 0.3, ctx.currentTime)
  gainNode.gain.linearRampToValueAtTime(volume * 0.3, ctx.currentTime + 0.9)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1)
  
  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + 1)
}

const playEmergency = (ctx, volume) => {
  // Double oscillator for more intense sound
  const osc1 = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const gainNode = ctx.createGain()
  
  osc1.connect(gainNode)
  osc2.connect(gainNode)
  gainNode.connect(ctx.destination)
  
  osc1.type = 'square'
  osc2.type = 'square'
  
  osc1.frequency.setValueAtTime(1000, ctx.currentTime)
  osc2.frequency.setValueAtTime(800, ctx.currentTime)
  
  // Rapid alternation
  osc1.frequency.setValueAtTime(1000, ctx.currentTime)
  osc1.frequency.setValueAtTime(800, ctx.currentTime + 0.1)
  osc1.frequency.setValueAtTime(1000, ctx.currentTime + 0.2)
  osc1.frequency.setValueAtTime(800, ctx.currentTime + 0.3)
  
  osc2.frequency.setValueAtTime(1200, ctx.currentTime)
  osc2.frequency.setValueAtTime(1000, ctx.currentTime + 0.1)
  osc2.frequency.setValueAtTime(1200, ctx.currentTime + 0.2)
  osc2.frequency.setValueAtTime(1000, ctx.currentTime + 0.3)
  
  gainNode.gain.setValueAtTime(volume * 0.2, ctx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4)
  
  osc1.start(ctx.currentTime)
  osc2.start(ctx.currentTime)
  osc1.stop(ctx.currentTime + 0.4)
  osc2.stop(ctx.currentTime + 0.4)
}

const playGentle = (ctx, volume) => {
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)
  
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(523.25, ctx.currentTime) // C5
  oscillator.frequency.setValueAtTime(659.25, ctx.currentTime + 0.3) // E5
  oscillator.frequency.setValueAtTime(783.99, ctx.currentTime + 0.6) // G5
  
  gainNode.gain.setValueAtTime(volume * 0.2, ctx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5)
  
  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + 1.5)
}

const startAlarm = () => {
  if (isAlarmActive.value) return
  
  isAlarmActive.value = true
  showFullscreenAlarm.value = true
  
  // Send browser notification
  sendBrowserNotification()
  
  // Determine alarm level based on overdue duration
  updateAlarmLevel()
  
  // Start playing alarm sound
  playAlarmSound()
  alarmIntervalId = setInterval(playAlarmSound, 3000)
  
  // Emit event
  emit('alarm-triggered', pendingMedications.value)
}

const stopAlarm = () => {
  isAlarmActive.value = false
  showFullscreenAlarm.value = false
  snoozeCount.value = 0
  
  // Clear intervals
  if (alarmIntervalId) {
    clearInterval(alarmIntervalId)
    alarmIntervalId = null
  }
  if (alarmTimeoutId) {
    clearTimeout(alarmTimeoutId)
    alarmTimeoutId = null
  }
  
  // Stop any playing sounds
  if (currentAlarmOscillator) {
    currentAlarmOscillator.stop()
    currentAlarmOscillator = null
  }
}

const snoozeAlarm = (minutes) => {
  snoozeCount.value++
  
  // Check if max snooze reached
  if (maxSnoozeCount.value > 0 && snoozeCount.value >= maxSnoozeCount.value) {
    // Auto escalate
    alarmLevel.value = 'critical'
    volume.value = Math.min(100, volume.value + 20)
    return
  }
  
  stopAlarm()
  
  // Set snooze timeout
  alarmTimeoutId = setTimeout(() => {
    startAlarm()
  }, minutes * 60 * 1000)
  
  // Send notification about snooze
  if (browserNotificationsEnabled.value) {
    new Notification('Medication Alarm Snoozed', {
      body: `Alarm will ring again in ${minutes} minutes`,
      icon: '/favicon.ico'
    })
  }
}

const takeAllMedications = () => {
  emit('medication-taken', pendingMedications.value)
  stopAlarm()
}

const skipAllMedications = () => {
  emit('medication-skipped', pendingMedications.value)
  stopAlarm()
}

const openFullscreenAlarm = () => {
  showFullscreenAlarm.value = true
}

const closeFullscreenAlarm = () => {
  // Don't stop alarm, just close overlay
  showFullscreenAlarm.value = false
}

const toggleSound = () => {
  soundEnabled.value = !soundEnabled.value
}

const updatePattern = () => {
  // Pattern will be used next time alarm plays
}

const toggleEscalation = () => {
  escalationEnabled.value = !escalationEnabled.value
}

const toggleBrowserNotifications = async () => {
  if (!browserNotificationsEnabled.value) {
    const permission = await Notification.requestPermission()
    browserNotificationsEnabled.value = permission === 'granted'
  } else {
    browserNotificationsEnabled.value = false
  }
}

const toggleAutoNotifyCaregiver = () => {
  autoNotifyCaregiver.value = !autoNotifyCaregiver.value
}

const isInQuietHours = () => {
  const now = new Date()
  const currentTime = now.toTimeString().slice(0, 5)
  
  if (quietHoursStart.value < quietHoursEnd.value) {
    return currentTime >= quietHoursStart.value && currentTime < quietHoursEnd.value
  } else {
    // Overnight (e.g., 22:00 to 07:00)
    return currentTime >= quietHoursStart.value || currentTime < quietHoursEnd.value
  }
}

const sendBrowserNotification = () => {
  if (browserNotificationsEnabled.value && 'Notification' in window) {
    const medNames = pendingMedications.value.map(m => m.name).join(', ')
    new Notification('🔔 Medication Reminder', {
      body: `Time to take: ${medNames}`,
      icon: '/favicon.ico',
      tag: 'medication-reminder',
      requireInteraction: true
    })
  }
}

const updateAlarmLevel = () => {
  const maxOverdue = Math.max(...pendingMedications.value.map(m => m.overdueMinutes), 0)
  
  if (maxOverdue > 60) {
    alarmLevel.value = 'critical'
  } else if (maxOverdue > 30) {
    alarmLevel.value = 'warning'
  } else {
    alarmLevel.value = 'normal'
  }
}

const testAlarm = () => {
  // Request notification permission first
  if (browserNotificationsEnabled.value && 'Notification' in window) {
    Notification.requestPermission()
  }
  
  // Play test sound
  playAlarmSound()
  
  // Show test notification
  if (browserNotificationsEnabled.value) {
    new Notification('🔔 Test Alarm', {
      body: 'This is a test of the medication alarm system',
      icon: '/favicon.ico'
    })
  }
}

// Watch for medication changes
watch(() => props.medications, (newMeds) => {
  const hasPendingMeds = newMeds.some(med => med.status === 'pending' || med.status === 'overdue')
  
  if (hasPendingMeds && !isAlarmActive.value) {
    // Auto-start alarm if medications become due
    // Note: You might want to add a delay here for early warning
    startAlarm()
  }
}, { deep: true })

// Lifecycle
onMounted(() => {
  // Request notification permission on mount
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission()
  }
})

onUnmounted(() => {
  stopAlarm()
})
</script>

<style scoped>
.medicine-alarm {
  @apply w-full;
}

/* Animations */
@keyframes flash {
  0%, 100% {
    opacity: 0;
  }
  50% {
    opacity: 0.3;
  }
}

.animate-flash {
  animation: flash 1s ease-in-out infinite;
}

/* Alarm overlay transitions */
.alarm-fade-enter-active,
.alarm-fade-leave-active {
  transition: opacity 0.3s ease;
}

.alarm-fade-enter-from,
.alarm-fade-leave-to {
  opacity: 0;
}

/* Pulse animation for critical alarm */
@keyframes pulse-critical {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.animate-pulse-critical {
  animation: pulse-critical 0.5s ease-in-out infinite;
}

/* Range input styling */
input[type="range"] {
  -webkit-appearance: none;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  background: #3b82f6;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s;
}

input[type="range"]::-webkit-slider-thumb:hover {
  background: #2563eb;
}

/* Custom scrollbar for medication list */
.max-h-96::-webkit-scrollbar {
  width: 8px;
}

.max-h-96::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.max-h-96::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

.max-h-96::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>

