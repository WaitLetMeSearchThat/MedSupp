<template>
  <div class="p-6">
    <EnhancedNav />
    <h1 class="text-3xl font-bold mb-6">Doctor's Dashboard</h1>
    <div class="flex space-x-4 mb-6">
      <select 
        v-model="selectedDoctor" 
        class="block w-1/3 p-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
      >
        <option value="">Select Doctor</option>
        <option v-for="doctor in doctorsList" :key="doctor.id" :value="doctor.id">
          {{ doctor.name }}
        </option>
      </select>
      <select 
        v-model="selectedPatientId" 
        class="block w-1/3 p-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        style="background: var(--bg-secondary); border-color: var(--border-primary); color: var(--text-primary);"
      >
        <option value="">Select Patient</option>
        <option v-for="patient in patientsList" :key="patient.id" :value="patient.id">
          {{ patient.name }} ({{ patient.id }})
        </option>
      </select>
    </div>
    <PatientList :selectedPatientId="selectedPatientId" />
    <div v-if="selectedPatientId" class="mt-8">
      <MedicineCalendar :patientId="selectedPatientId" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import PatientList from '@/components/DoctorComponents/PatientList.vue'
import MedicineCalendar from '../components/common/MedicineCalendar.vue'
import EnhancedNav from '../components/Layout/EnhancedNav.vue'
import { usePatients } from '../composables/usePatients'

const { patientsList, selectedPatientId, selectedPatient } = usePatients()

const doctorsList = ref([
  { id: 'doc1', name: 'Dr. Sarah Johnson' },
  { id: 'doc2', name: 'Dr. Michael Lee' },
  { id: 'doc3', name: 'Dr. Emily White' },
]);

const selectedDoctor = ref('');

// Note: selectedPatientId and selectedPatient are now from usePatients composable
</script>

