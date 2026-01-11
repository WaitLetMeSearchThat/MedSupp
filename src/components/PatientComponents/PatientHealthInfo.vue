<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">My Health Information</h2>
    
    <!-- Welcome Card -->
    <div class="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl shadow-md p-6 mb-8 border-l-4 border-teal-500">
      <div class="flex items-center">
        <div class="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
          <span class="text-teal-600 text-2xl font-bold">P</span>
        </div>
        <div class="ml-6">
          <h3 class="text-2xl font-bold text-gray-800">Welcome, Patient P001</h3>
          <p class="text-gray-600">View your medical information and upcoming appointments</p>
        </div>
      </div>
    </div>

    <!-- Medical Information Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Personal Information -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h3 class="text-xl font-semibold text-gray-800 mb-4">Personal Information</h3>
        <div class="space-y-4">
          <div class="flex justify-between border-b pb-3">
            <span class="text-gray-600">Full Name</span>
            <span class="font-medium">Jenifer Canete</span>
          </div>
          <div class="flex justify-between border-b pb-3">
            <span class="text-gray-600">Patient ID</span>
            <span class="font-medium">P001</span>
          </div>
          <div class="flex justify-between border-b pb-3">
            <span class="text-gray-600">Date of Birth</span>
            <span class="font-medium">March 15, 1978 (45 years)</span>
          </div>
          <div class="flex justify-between border-b pb-3">
            <span class="text-gray-600">Contact</span>
            <span class="font-medium">(555) 123-4567</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Primary Doctor</span>
            <span class="font-medium">Dr. Sarah Johnson</span>
          </div>
        </div>
      </div>

      <!-- Medical Summary -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h3 class="text-xl font-semibold text-gray-800 mb-4">Medical Summary</h3>
        <div class="space-y-4">
          <div>
            <p class="text-gray-600 mb-1">Primary Condition</p>
            <p class="font-medium text-blue-600">Hypertension</p>
            <p class="text-sm text-gray-500">Diagnosed: May 20, 2023</p>
          </div>
          <div class="border-t pt-4">
            <p class="text-gray-600 mb-2">Current Medications</p>
            <ul class="space-y-2">
              <li class="flex items-center">
                <div class="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                <span>Lisinopril 10mg - Once daily</span>
              </li>
              <li class="flex items-center">
                <div class="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span>Metformin 500mg - Twice daily</span>
              </li>
            </ul>
          </div>
          <div class="border-t pt-4">
            <p class="text-gray-600 mb-2">Allergies</p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">Penicillin</span>
              <span class="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">Peanuts</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Vital Signs History -->
      <div class="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
        <h3 class="text-xl font-semibold text-gray-800 mb-4">Recent Vital Signs</h3>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-medium text-gray-700">Date & Time</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-gray-700">Blood Pressure</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-gray-700">Heart Rate</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-gray-700">Temperature</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-gray-700">Oxygen Level</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-gray-700">Taken By</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="(vital, index) in vitals" :key="index" 
                  :class="index % 2 === 0 ? 'bg-white' : 'bg-gray-50'">
                <td class="px-4 py-3 text-sm font-medium text-gray-900">{{ vital.date }}</td>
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
      <div class="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
        <h3 class="text-xl font-semibold text-gray-800 mb-4">Upcoming Appointments</h3>
        <div class="space-y-4">
          <div v-for="appointment in appointments" :key="appointment.id" 
               class="border border-gray-200 rounded-lg p-4 hover:bg-blue-50 transition-colors">
            <div class="flex justify-between items-center">
              <div>
                <h4 class="font-medium text-gray-800">{{ appointment.type }}</h4>
                <p class="text-sm text-gray-600">With {{ appointment.doctor }}</p>
              </div>
              <div class="text-right">
                <p class="font-medium text-gray-800">{{ appointment.date }}</p>
                <p class="text-sm text-gray-600">{{ appointment.time }}</p>
              </div>
            </div>
            <div class="mt-3 flex items-center text-sm text-gray-600">
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
              </svg>
              {{ appointment.location }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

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