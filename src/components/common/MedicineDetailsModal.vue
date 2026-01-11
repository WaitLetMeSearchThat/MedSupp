<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" @click.self="closeModal">
    <div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <!-- Header -->
      <div class="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-xl">
        <div class="flex justify-between items-start">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div>
                <h2 class="text-2xl font-bold text-white">{{ medicine.name }}</h2>
                <p class="text-blue-100 text-lg">{{ medicine.dosage }}</p>
              </div>
            </div>
          </div>
          <button 
            @click="closeModal"
            class="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6 space-y-6">
        <!-- Description/Purpose -->
        <div v-if="medicine.description" class="bg-blue-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-blue-800 mb-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
            </svg>
            What is this medication for?
          </h3>
          <p class="text-gray-700">{{ medicine.description }}</p>
        </div>

        <!-- Instructions -->
        <div v-if="medicine.instructions" class="bg-green-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-green-800 mb-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            How to take
          </h3>
          <p class="text-gray-700">{{ medicine.instructions }}</p>
        </div>

        <!-- Side Effects -->
        <div v-if="medicine.sideEffects && medicine.sideEffects.length > 0" class="bg-yellow-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-yellow-800 mb-3">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            Possible Side Effects
          </h3>
          <ul class="space-y-2">
            <li v-for="(effect, index) in medicine.sideEffects" :key="index" class="flex items-start gap-2 text-gray-700">
              <span class="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
              {{ effect }}
            </li>
          </ul>
        </div>

        <!-- Warnings & Precautions -->
        <div v-if="medicine.warnings && medicine.warnings.length > 0" class="bg-red-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-red-800 mb-3">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            Warnings & Precautions
          </h3>
          <ul class="space-y-2">
            <li v-for="(warning, index) in medicine.warnings" :key="index" class="flex items-start gap-2 text-gray-700">
              <span class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
              {{ warning }}
            </li>
          </ul>
        </div>

        <!-- Storage -->
        <div v-if="medicine.storage" class="bg-purple-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-purple-800 mb-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
              <path fill-rule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clip-rule="evenodd" />
            </svg>
            Storage Instructions
          </h3>
          <p class="text-gray-700">{{ medicine.storage }}</p>
        </div>

        <!-- Missed Dose -->
        <div v-if="medicine.missedDose" class="bg-indigo-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-indigo-800 mb-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
            </svg>
            What if I miss a dose?
          </h3>
          <p class="text-gray-700">{{ medicine.missedDose }}</p>
        </div>

        <!-- Drug Interactions -->
        <div v-if="medicine.interactions && medicine.interactions.length > 0" class="bg-orange-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-orange-800 mb-3">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            Drug Interactions
          </h3>
          <ul class="space-y-2">
            <li v-for="(interaction, index) in medicine.interactions" :key="index" class="flex items-start gap-2 text-gray-700">
              <span class="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
              {{ interaction }}
            </li>
          </ul>
        </div>

        <!-- Additional Info -->
        <div v-if="medicine.additionalInfo" class="bg-gray-50 rounded-xl p-4">
          <h3 class="flex items-center gap-2 text-lg font-semibold text-gray-800 mb-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
            </svg>
            Additional Information
          </h3>
          <p class="text-gray-700">{{ medicine.additionalInfo }}</p>
        </div>

        <!-- Emergency Contact -->
        <div class="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-4 border border-red-100">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p class="font-medium text-gray-800">Have questions or concerns?</p>
              <p class="text-sm text-gray-600">Contact your healthcare provider immediately if you experience any adverse effects.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="sticky bottom-0 bg-gray-50 p-4 rounded-b-xl border-t">
        <button 
          @click="closeModal"
          class="w-full px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  medicine: {
    type: Object,
    required: true,
    default: () => ({
      name: '',
      dosage: '',
      description: '',
      instructions: '',
      sideEffects: [],
      warnings: [],
      storage: '',
      missedDose: '',
      interactions: [],
      additionalInfo: '',
    }),
  },
})

const emit = defineEmits(['close'])

const closeModal = () => {
  emit('close')
}
</script>

