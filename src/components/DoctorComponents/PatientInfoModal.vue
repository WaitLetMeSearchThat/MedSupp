<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div class="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-2xl font-bold text-gray-800">Patient Details</h3>
          <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Patient Info -->
        <div class="space-y-6">
          <!-- Personal Info -->
          <div class="bg-blue-50 p-4 rounded-lg">
            <h4 class="text-lg font-semibold text-blue-800 mb-3">Personal Information</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-600">Full Name</p>
                <p class="font-medium">{{ patient.name }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Patient ID</p>
                <p class="font-medium">{{ patient.id }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Age</p>
                <p class="font-medium">{{ patient.age }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Date of Birth</p>
                <p class="font-medium">1978-03-15</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Contact</p>
                <p class="font-medium">(555) 123-4567</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Email</p>
                <p class="font-medium">john.smith@email.com</p>
              </div>
            </div>
          </div>

          <!-- Medication Management Section -->
          <div>
            <div class="flex justify-between items-center mb-3">
              <h4 class="text-lg font-semibold text-gray-800">Medication Management</h4>
              <button 
                @click="showAddMedicineModal = true"
                class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 flex items-center gap-1"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                Add Medicine
              </button>
            </div>
            <MedicineCalendar :patientId="patient.id" @edit="editMedicine" @delete="deleteMedicine" />
          </div>

          <!-- Medical History -->
          <div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Medical History</h4>
            <div class="space-y-3">
              <div class="flex items-start">
                <div class="flex-1">
                  <p class="font-medium">{{ patient.condition }}</p>
                  <p class="text-sm text-gray-600">Diagnosed: 2023-05-20</p>
                </div>
                <span class="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">Active</span>
              </div>
              <div class="border-t pt-3">
                <p class="font-medium">Allergies</p>
                <p class="text-sm text-gray-600">Penicillin, Peanuts</p>
              </div>
              <div class="border-t pt-3">
                <p class="font-medium">Medications</p>
                <p class="text-sm text-gray-600">Lisinopril 10mg, Metformin 500mg</p>
              </div>
            </div>
          </div>

          <!-- Notes Section -->
          <div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Doctor's Notes</h4>
            <textarea 
              class="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add notes here..."
            ></textarea>
            <button class="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Save Notes
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MedicineCalendar from '../common/MedicineCalendar.vue'

const showAddMedicineModal = ref(false)

const editMedicine = (med) => {
  console.log('Edit medicine:', med)
  // Will be implemented
}

const deleteMedicine = (med) => {
  console.log('Delete medicine:', med)
  // Will be implemented
}

defineProps({
  patient: {
    type: Object,
    required: true
  }
})

defineEmits(['close'])
</script>
