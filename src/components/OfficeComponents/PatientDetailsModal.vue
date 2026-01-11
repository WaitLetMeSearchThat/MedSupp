<template>
  <div 
    v-if="showModal"
    class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
    @click.self="closeModal"
  >
    <div class="glass-card gradient-card p-6 max-w-md w-full animate-scale-in">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <h3 class="text-xl font-bold text-primary-dark">Patient Details</h3>
        <button 
          @click="closeModal" 
          class="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full p-1 transition-colors"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Patient Info Card -->
      <div class="space-y-4">
        <!-- Queue Number - Prominent -->
        <div class="text-center p-4 bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl border border-blue-200">
          <div class="text-sm text-secondary mb-1">Queue Number</div>
          <div class="text-4xl font-bold text-blue-600">{{ patient.number }}</div>
        </div>

        <!-- Patient Name -->
        <div class="flex items-center space-x-3 p-4 bg-primary/5 rounded-xl">
          <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
            <span class="text-white font-bold text-lg">{{ getInitials(patient.patientName) }}</span>
          </div>
          <div>
            <div class="text-sm text-secondary">Patient Name</div>
            <div class="font-bold text-primary-dark text-lg">{{ patient.patientName }}</div>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="p-4 bg-green-50 rounded-xl border border-green-100">
          <h4 class="text-sm font-semibold text-green-800 mb-3 flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Contact Information
          </h4>
          <div class="space-y-2">
            <div v-if="patient.contact" class="flex items-center text-sm">
              <span class="text-secondary w-20">Phone:</span>
              <span class="font-medium text-primary-dark">{{ patient.contact }}</span>
            </div>
            <div v-if="patient.email" class="flex items-center text-sm">
              <span class="text-secondary w-20">Email:</span>
              <span class="font-medium text-primary-dark">{{ patient.email }}</span>
            </div>
            <div v-if="!patient.contact && !patient.email" class="text-sm text-gray-500 italic">
              No contact information provided
            </div>
          </div>
        </div>

        <!-- Purpose of Visit -->
        <div class="p-4 bg-purple-50 rounded-xl border border-purple-100">
          <h4 class="text-sm font-semibold text-purple-800 mb-3 flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Purpose of Visit
          </h4>
          <div class="text-sm">
            <span 
              class="inline-block px-3 py-1 rounded-full text-sm font-medium"
              :class="getPurposeClass(patient.purpose)"
            >
              {{ patient.purpose || 'Not specified' }}
            </span>
          </div>
        </div>

        <!-- Timestamp -->
        <div class="flex items-center justify-between text-sm p-3 bg-gray-50 rounded-lg">
          <span class="text-secondary">Queued at:</span>
          <span class="font-medium text-primary-dark">{{ formatTimestamp(patient.timestamp) }}</span>
        </div>

        <!-- Wait Time -->
        <div class="flex items-center justify-between text-sm p-3 bg-yellow-50 rounded-lg">
          <span class="text-secondary">Wait time:</span>
          <span class="font-medium text-yellow-700">{{ formatWaitTime(patient.timestamp) }}</span>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-6 space-y-3">
        <button 
          @click="handleCall"
          class="w-full btn-gradient-primary py-3 flex items-center justify-center space-x-2"
        >
          <span>📢</span>
          <span>Call Patient</span>
        </button>
        
        <button 
          @click="handleComplete"
          class="w-full glass-card py-3 border border-green-200 text-green-700 hover:bg-green-50 transition-colors flex items-center justify-center space-x-2"
        >
          <span>✅</span>
          <span>Complete Visit</span>
        </button>
        
        <button 
          @click="closeModal"
          class="w-full glass-card py-3 border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  patient: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['close', 'call', 'complete'])

const showModal = ref(false)

// Watch for show prop changes
watch(() => props.show, (newVal) => {
  showModal.value = newVal
})

// Watch for patient changes
watch(() => props.patient, (newVal) => {
  if (newVal && newVal.timestamp) {
    // Ensure timestamp is a Date object
    if (typeof newVal.timestamp === 'string') {
      props.patient.timestamp = new Date(newVal.timestamp)
    }
  }
})

const closeModal = () => {
  showModal.value = false
  emit('close')
}

const handleCall = () => {
  emit('call', props.patient)
  closeModal()
}

const handleComplete = () => {
  emit('complete', props.patient)
  closeModal()
}

const getInitials = (name) => {
  if (!name) return '?'
  return name.split(' ').map(n => n.charAt(0)).join('').toUpperCase().slice(0, 2)
}

const formatTimestamp = (timestamp) => {
  if (!timestamp) return 'Unknown'
  const date = new Date(timestamp)
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const formatWaitTime = (timestamp) => {
  if (!timestamp) return 'Unknown'
  const waitMs = Date.now() - new Date(timestamp).getTime()
  const waitMinutes = Math.floor(waitMs / 60000)
  
  if (waitMinutes < 1) return 'Just now'
  if (waitMinutes === 1) return '1 minute'
  if (waitMinutes < 60) return `${waitMinutes} minutes`
  
  const hours = Math.floor(waitMinutes / 60)
  const mins = waitMinutes % 60
  return `${hours}h ${mins}m`
}

const getPurposeClass = (purpose) => {
  const purposes = {
    'Billing Inquiry': 'bg-blue-100 text-blue-800',
    'Payment': 'bg-green-100 text-green-800',
    'Insurance Claims': 'bg-purple-100 text-purple-800',
    'Admission': 'bg-orange-100 text-orange-800',
    'Follow-up': 'bg-teal-100 text-teal-800',
    'New Patient': 'bg-pink-100 text-pink-800',
    'Prescription': 'bg-red-100 text-red-800',
    'Lab Results': 'bg-indigo-100 text-indigo-800'
  }
  
  return purposes[purpose] || 'bg-gray-100 text-gray-800'
}
</script>

