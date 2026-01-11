<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-6 gradient-text">Patient Interaction</h2>
    
    <!-- Patient Selection -->
    <div class="mb-8">
      <label class="block text-sm font-medium mb-2" style="color: var(--text-secondary);">Select Patient</label>
      <select 
        v-model="selectedPatientId"
        class="w-full md:w-1/3 p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
      >
        <option value="">Choose a patient</option>
        <option v-for="p in patientsList" :key="p.id" :value="p.id">
          {{ p.name }} ({{ p.id }})
        </option>
      </select>
    </div>
 
    <!-- Vital Signs Input -->
    <div v-if="selectedPatient" class="glass-card p-6 mb-6">
      <h3 class="text-xl font-semibold mb-4" style="color: var(--text-primary);">Vital Signs</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--text-secondary);">Blood Pressure</label>
          <input 
            v-model="vitals.bloodPressure"
            type="text" 
            placeholder="120/80"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
          >
        </div>
        
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--text-secondary);">Heart Rate</label>
          <input 
            v-model="vitals.heartRate"
            type="number" 
            placeholder="72"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
          >
        </div>
        
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--text-secondary);">Temperature (°C)</label>
          <input 
            v-model="vitals.temperature"
            type="number" 
            step="0.1"
            placeholder="36.6"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
          >
        </div>
        
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--text-secondary);">Oxygen Saturation (%)</label>
          <input 
            v-model="vitals.oxygenSaturation"
            type="number" 
            placeholder="98"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
          >
        </div>
      </div>

      <!-- Additional Info -->
      <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--text-secondary);">Symptoms</label>
          <textarea 
            v-model="vitals.symptoms"
            class="w-full h-32 p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary); resize: none;"
            placeholder="Describe symptoms..."
          ></textarea>
        </div>
        
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--text-secondary);">Medication Administered</label>
          <textarea 
            v-model="vitals.medication"
            class="w-full h-32 p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary); resize: none;"
            placeholder="List medications..."
          ></textarea>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-6 flex space-x-4">
        <button 
          @click="saveVitals"
          class="px-6 py-3 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
          style="background: var(--secondary-gradient);"
        >
          Save Vital Signs
        </button>
        <button 
          @click="resetVitals"
          class="px-6 py-3 font-medium rounded-lg hover:opacity-90 transition-opacity"
          style="background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-primary);"
        >
          Reset
        </button>
      </div>
    </div>

    <!-- Medication Monitoring Section -->
    <div v-if="selectedPatient" class="glass-card p-6 mb-6">
      <h3 class="text-xl font-semibold mb-4 flex items-center gap-2" style="color: var(--text-primary);">
        <svg class="w-6 h-6" style="color: var(--secondary);" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        Medication Monitoring
      </h3>
      <MedicineCalendar :patientId="selectedPatientId" />
    </div>

    <!-- Recent Entries -->
    <div v-if="selectedPatient" class="glass-card p-6">
      <h3 class="text-xl font-semibold mb-4" style="color: var(--text-primary);">Recent Vital Entries</h3>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y" style="border-color: var(--border-primary);">
          <thead style="background: var(--bg-secondary);">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-medium uppercase" style="color: var(--text-tertiary);">Time</th>
              <th class="px-4 py-3 text-left text-xs font-medium uppercase" style="color: var(--text-tertiary);">BP</th>
              <th class="px-4 py-3 text-left text-xs font-medium uppercase" style="color: var(--text-tertiary);">HR</th>
              <th class="px-4 py-3 text-left text-xs font-medium uppercase" style="color: var(--text-tertiary);">Temp</th>
              <th class="px-4 py-3 text-left text-xs font-medium uppercase" style="color: var(--text-tertiary);">O2</th>
              <th class="px-4 py-3 text-left text-xs font-medium uppercase" style="color: var(--text-tertiary);">Nurse</th>
            </tr>
          </thead>
          <tbody class="divide-y" style="border-color: var(--border-primary);">
            <tr v-for="(entry, index) in recentEntries" :key="index" style="background: var(--bg-primary);">
              <td class="px-4 py-3 text-sm" style="color: var(--text-primary);">{{ entry.time }}</td>
              <td class="px-4 py-3 text-sm" style="color: var(--text-primary);">{{ entry.bp }}</td>
              <td class="px-4 py-3 text-sm" style="color: var(--text-primary);">{{ entry.hr }}</td>
              <td class="px-4 py-3 text-sm" style="color: var(--text-primary);">{{ entry.temp }}°C</td>
              <td class="px-4 py-3 text-sm" style="color: var(--text-primary);">{{ entry.o2 }}%</td>
              <td class="px-4 py-3 text-sm" style="color: var(--text-primary);">{{ entry.nurse }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import MedicineCalendar from '../common/MedicineCalendar.vue'
import { usePatients } from '../../composables/usePatients.js'

const { patientsList, selectedPatientId, selectedPatient } = usePatients()

const vitals = ref({
  bloodPressure: '',
  heartRate: '',
  temperature: '',
  oxygenSaturation: '',
  symptoms: '',
  medication: ''
})

const recentEntries = ref([
  { time: '10:30 AM', bp: '120/80', hr: 72, temp: 36.6, o2: 98, nurse: 'Nurse Jane' },
  { time: '08:00 AM', bp: '118/78', hr: 70, temp: 36.5, o2: 99, nurse: 'Nurse Jane' },
  { time: 'Yesterday, 2:00 PM', bp: '125/82', hr: 75, temp: 36.8, o2: 97, nurse: 'Nurse Mark' },
])

// selectedPatient is now from usePatients composable

const saveVitals = () => {
  if (!selectedPatient.value) {
    alert('Please select a patient first')
    return
  }
  
  const newEntry = {
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    bp: vitals.value.bloodPressure,
    hr: vitals.value.heartRate,
    temp: vitals.value.temperature,
    o2: vitals.value.oxygenSaturation,
    nurse: 'You'
  }
  
  recentEntries.value.unshift(newEntry)
  alert('Vital signs saved successfully!')
  resetVitals()
}

const resetVitals = () => {
  vitals.value = {
    bloodPressure: '',
    heartRate: '',
    temperature: '',
    oxygenSaturation: '',
    symptoms: '',
    medication: ''
  }
}
</script>

