<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Patient List</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="patient in patientsList" 
        :key="patient.id"
        @click="selectPatient(patient)"
        class="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-blue-500"
        :class="{ 'ring-2 ring-blue-500': selectedPatientId === patient.id }"
      >
        <div class="flex items-center mb-4">
          <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <span class="text-blue-600 font-bold">{{ patient.name.charAt(0) }}</span>
          </div>
          <div class="ml-4">
            <h3 class="text-lg font-semibold text-gray-800">{{ patient.name }}</h3>
            <p class="text-gray-600">ID: {{ patient.id }}</p>
          </div>
        </div>
        
        <div class="space-y-2">
          <div class="flex justify-between">
            <span class="text-gray-600">Age:</span>
            <span class="font-medium">{{ patient.age }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Condition:</span>
            <span class="font-medium text-blue-600">{{ patient.condition }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Last Visit:</span>
            <span class="font-medium">{{ patient.lastVisit }}</span>
          </div>
        </div>
        
        <div class="mt-4 pt-4 border-t">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
            :class="getPriorityClass(patient.priority)">
            {{ patient.priority }}
          </span>
        </div>
      </div>
    </div>

    <!-- Patient Info Modal -->
    <PatientInfoModal 
      v-if="selectedPatient"
      :patient="selectedPatient"
      @close="selectedPatient = null"
    />

    <!-- Medicine Calendar for Selected Patient -->
    <div v-if="selectedPatientId" class="mt-8">
      <MedicineCalendar :patientId="selectedPatientId" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import PatientInfoModal from './PatientInfoModal.vue'
import MedicineCalendar from '../common/MedicineCalendar.vue'
import { usePatients } from '../../composables/usePatients'

const props = defineProps({
  selectedPatientId: {
    type: String,
    default: ''
  }
})

const { patientsList } = usePatients()
const selectedPatient = ref(null)

// Watch for prop changes and update selected patient
watch(() => props.selectedPatientId, (newId) => {
  if (newId) {
    const patient = patientsList.value.find(p => p.id === newId)
    if (patient) {
      selectedPatient.value = patient
    }
  } else {
    selectedPatient.value = null
  }
})

const selectPatient = (patient) => {
  selectedPatient.value = patient
}

const getPriorityClass = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'high': return 'bg-red-100 text-red-800'
    case 'medium': return 'bg-yellow-100 text-yellow-800'
    case 'low': return 'bg-green-100 text-green-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}
</script>
