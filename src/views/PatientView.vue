<template>
  <div class="min-h-screen">
    <EnhancedNav />
    <div class="p-6">
      <h2 class="text-2xl font-bold mb-6">My Health Information</h2>
      
      <!-- Patient Selection Dropdown -->
      <div class="mb-8">
        <label class="block text-sm font-medium mb-2">View Patient Information</label>
        <select 
          v-model="selectedPatientId"
          class="w-full md:w-1/3 p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
        >
          <option v-for="p in patientsList" :key="p.id" :value="p.id">
            {{ p.name }} ({{ p.id }})
          </option>
        </select>
      </div>
      
      <!-- Welcome Card -->
      <div class="gradient-card mb-8">
        <div class="flex items-center">
          <div class="w-16 h-16 rounded-full flex items-center justify-center" style="background: var(--secondary-light);">
            <span style="color: var(--secondary-dark);" class="text-2xl font-bold">{{ selectedPatientId.charAt(0) }}</span>
          </div>
          <div class="ml-6">
            <h3 class="text-2xl font-bold">Welcome, {{ selectedPatient?.name || 'Patient' }}</h3>
            <p style="opacity: 0.8;">View your medical information and upcoming appointments</p>
          </div>
        </div>
      </div>

      <!-- Medical Information Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Medication Routine -->
        <div class="lg:col-span-2">
          <MedicineCalendar :patientId="selectedPatientId" />
        </div>

        <!-- Personal Information -->
        <div class="glass-card p-6">
          <h3 class="text-xl font-semibold mb-4">Personal Information</h3>
          <div class="space-y-4">
            <div class="flex justify-between border-b pb-3">
              <span style="opacity: 0.7;">Full Name</span>
              <span class="font-medium">{{ selectedPatient?.name || 'N/A' }}</span>
            </div>
            <div class="flex justify-between border-b pb-3">
              <span style="opacity: 0.7;">Patient ID</span>
              <span class="font-medium">{{ selectedPatientId }}</span>
            </div>
            <div class="flex justify-between border-b pb-3">
              <span style="opacity: 0.7;">Date of Birth</span>
              <span class="font-medium">March 15, 1978 (45 years)</span>
            </div>
            <div class="flex justify-between border-b pb-3">
              <span style="opacity: 0.7;">Contact</span>
              <span class="font-medium">(555) 123-4567</span>
            </div>
            <div class="flex justify-between">
              <span style="opacity: 0.7;">Primary Doctor</span>
              <span class="font-medium">Dr. Sarah Johnson</span>
            </div>
          </div>
        </div>

        <!-- Medical Summary -->
        <div class="glass-card p-6">
          <h3 class="text-xl font-semibold mb-4">Medical Summary</h3>
          <div class="space-y-4">
            <div>
              <p style="opacity: 0.7;" class="mb-1">Primary Condition</p>
              <p class="font-medium" style="color: var(--primary);">Hypertension</p>
              <p class="text-sm" style="opacity: 0.5;">Diagnosed: May 20, 2023</p>
            </div>
            <div class="border-t pt-4">
              <p style="opacity: 0.7;" class="mb-2">Current Medications</p>
              <ul class="space-y-2">
                <li class="flex items-center">
                  <div class="w-2 h-2 rounded-full mr-3" style="background: var(--primary);"></div>
                  <span>Lisinopril 10mg - Once daily</span>
                </li>
                <li class="flex items-center">
                  <div class="w-2 h-2 rounded-full mr-3" style="background: var(--secondary);"></div>
                  <span>Metformin 500mg - Twice daily</span>
                </li>
              </ul>
            </div>
            <div class="border-t pt-4">
              <p style="opacity: 0.7;" class="mb-2">Allergies</p>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 rounded-full text-sm" style="background: var(--error-gradient); color: white;">Penicillin</span>
                <span class="px-3 py-1 rounded-full text-sm" style="background: var(--error-gradient); color: white;">Peanuts</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Vital Signs History -->
        <div class="glass-card p-6 lg:col-span-2">
          <h3 class="text-xl font-semibold mb-4">Recent Vital Signs</h3>
          <div class="overflow-x-auto">
            <table class="min-w-full">
              <thead>
                <tr style="background: var(--bg-secondary);">
                  <th class="px-4 py-3 text-left text-sm font-medium" style="opacity: 0.7;">Date & Time</th>
                  <th class="px-4 py-3 text-left text-sm font-medium" style="opacity: 0.7;">Blood Pressure</th>
                  <th class="px-4 py-3 text-left text-sm font-medium" style="opacity: 0.7;">Heart Rate</th>
                  <th class="px-4 py-3 text-left text-sm font-medium" style="opacity: 0.7;">Temperature</th>
                  <th class="px-4 py-3 text-left text-sm font-medium" style="opacity: 0.7;">Oxygen Level</th>
                  <th class="px-4 py-3 text-left text-sm font-medium" style="opacity: 0.7;">Taken By</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(vital, index) in vitals" :key="index" 
                    :style="index % 2 === 0 ? 'background: var(--bg-primary);' : 'background: var(--bg-secondary);'">
                  <td class="px-4 py-3 text-sm font-medium">{{ vital.date }}</td>
                  <td class="px-4 py-3 text-sm">{{ vital.bloodPressure }}</td>
                  <td class="px-4 py-3 text-sm">{{ vital.heartRate }} bpm</td>
                  <td class="px-4 py-3 text-sm">{{ vital.temperature }}°C</td>
                  <td class="px-4 py-3 text-sm">{{ vital.oxygenLevel }}%</td>
                  <td class="px-4 py-3 text-sm">{{ vital.takenBy }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Appointments -->
        <div class="glass-card p-6 lg:col-span-2">
          <h3 class="text-xl font-semibold mb-4">Upcoming Appointments</h3>
          <div class="space-y-4">
            <div v-for="appointment in appointments" :key="appointment.id" 
                 class="border rounded-lg p-4 hover-lift" style="border-color: var(--border-primary);">
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-medium">{{ appointment.type }}</h4>
                  <p class="text-sm" style="opacity: 0.7;">With {{ appointment.doctor }}</p>
                </div>
                <div class="text-right">
                  <p class="font-medium">{{ appointment.date }}</p>
                  <p class="text-sm" style="opacity: 0.7;">{{ appointment.time }}</p>
                </div>
              </div>
              <div class="mt-3 flex items-center text-sm" style="opacity: 0.7;">
                <span class="mr-2">📍</span>
                {{ appointment.location }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import EnhancedNav from '../components/Layout/EnhancedNav.vue'
import MedicineCalendar from '../components/common/MedicineCalendar.vue'
import { usePatients } from '../composables/usePatients'

const { patientsList, selectedPatientId, selectedPatient } = usePatients()

const vitals = ref([
  { date: 'Today, 10:30 AM', bloodPressure: '120/80', heartRate: 72, temperature: 36.6, oxygenLevel: 98, takenBy: 'Nurse Jane' },
  { date: 'Today, 8:00 AM', bloodPressure: '118/78', heartRate: 70, temperature: 36.5, oxygenLevel: 99, takenBy: 'Nurse Jane' },
  { date: 'Yesterday, 2:00 PM', bloodPressure: '125/82', heartRate: 75, temperature: 36.8, oxygenLevel: 97, takenBy: 'Nurse Mark' },
  { date: 'Jan 10, 2024, 9:15 AM', bloodPressure: '122/80', heartRate: 74, temperature: 36.7, oxygenLevel: 98, takenBy: 'Dr. Johnson' },
])

const appointments = ref([
  { id: 1, type: 'Regular Check-up', doctor: 'Dr. Sarah Johnson', date: 'January 25, 2024', time: '10:00 AM', location: 'Room 302' },
  { id: 2, type: 'Blood Test', doctor: 'Lab Technician', date: 'January 28, 2024', time: '2:30 PM', location: 'Lab 101' },
  { id: 3, type: 'Cardiology Consultation', doctor: 'Dr. Michael Chen', date: 'February 5, 2024', time: '11:15 AM', location: 'Cardiology Dept.' },
])
</script>

