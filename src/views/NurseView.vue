<template>
  <div class="min-h-screen">
    <EnhancedNav />
    <div class="p-6">
      <h1 class="text-3xl font-bold mb-6">Nurse's Dashboard</h1>
      <PatientInteraction />
    </div>
  </div>
</template>

<script setup>
import EnhancedNav from '../components/Layout/EnhancedNav.vue'
import PatientInteraction from '../components/NurseComponents/PatientInteraction.vue'
</script>

