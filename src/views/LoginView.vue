<template>
  <div class="min-h-screen theme-container">
    <!-- Unified Header Navigation -->
    <EnhancedNav />

    <!-- Main Content -->
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <!-- Welcome Section -->
      <div class="glass-card gradient-card p-6 mb-8 animate-fade-in-up">
        <div class="flex flex-col lg:flex-row items-start justify-between gap-6">
          <div class="lg:w-2/3">
            <div class="inline-flex items-center space-x-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm mb-3">
              <span>🏆</span>
              <span class="font-medium">DOH Accredited</span>
            </div>
            
            <h2 class="text-2xl md:text-3xl font-bold text-primary-dark mb-4">
              Welcome to RMCI Digital Portal
            </h2>
            
            <p class=" mb-6">
              Serving Negrosanon with comprehensive medical care. Select your role to continue.
            </p>
            
            <!-- Compact Hospital Stats -->
            <div class="flex items-center space-x-6 mb-6">
              <div class="text-center">
                <div class="text-xl font-bold text-primary">250+</div>
                <div class="text-xs text-secondary">Medical Staff</div>
              </div>
              <div class="text-center">
                <div class="text-xl font-bold text-primary">24/7</div>
                <div class="text-xs text-secondary">Emergency</div>
              </div>
              <div class="text-center">
                <div class="text-xl font-bold text-primary">45+</div>
                <div class="text-xs text-secondary">Years</div>
              </div>
            </div>
          </div>
          
          <!-- Quick Info Panel -->
          <div class="lg:w-1/3 glass-card p-4 border-l-2 border-primary">
            <h3 class="text-base font-bold text-primary-dark mb-3">Hospital Updates</h3>
            <div class="space-y-3">
              <div class="flex items-center space-x-2">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-green-600 text-sm">✅</span>
                </div>
                <div>
                  <p class="text-sm font-medium text-primary-dark">COVID-19 Vaccines</p>
                  <p class="text-xs text-secondary">Daily 8AM-5PM</p>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-blue-600 text-sm">📅</span>
                </div>
                <div>
                  <p class="text-sm font-medium text-primary-dark">Online Appointments</p>
                  <p class="text-xs text-secondary">Book Now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Role Selection -->
      <div class="mb-12">
        <div class="mb-8">
          <h3 class="text-xl font-bold text-primary-dark mb-2">Portal Access</h3>
          <p class=" text-sm">
            We're making healthcare easier. Convenience for Patients, Nurses, and Doctors.
          </p>
        </div>

        <!-- Role Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Patient Card -->
          <div 
            class="group glass-card gradient-card hover-glow cursor-pointer animate-fade-in-up animate-delay-200"
            @click="navigateTo('/patient', $event)"
          >
            <div class="p-5">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center">
                    <span class="text-2xl">👤</span>
                  </div>
                  <div>
                    <h4 class="text-lg font-bold text-primary-dark">Patient</h4>
                    <p class="text-xs text-secondary">Medical Records</p>
                  </div>
                </div>
                <button class="btn-gradient-primary text-sm px-3 py-2">Access →</button>
              </div>
              
              <div class="space-y-2">
                <div class="flex items-center space-x-2">
                  <span class="text-green-500 text-sm">✓</span>
                  <span class="text-sm text-primary-dark">Medicine Tracking</span>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="text-green-500 text-sm">✓</span>
                  <span class="text-sm text-primary-dark">Routine Schedule</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Nurse Card -->
          <div 
            class="group glass-card gradient-card hover-glow cursor-pointer animate-fade-in-up animate-delay-300"
            @click="navigateTo('/nurse', $event)"
          >
            <div class="p-5">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="w-12 h-12 bg-gradient-to-br from-green-100 to-green-50 rounded-xl flex items-center justify-center">
                    <span class="text-2xl">👩‍⚕️</span>
                  </div>
                  <div>
                    <h4 class="text-lg font-bold text-primary-dark">Nurse</h4>
                    <p class="text-xs text-secondary">Patient Care</p>
                  </div>
                </div>
                <button class="btn-gradient-primary text-sm px-3 py-2">Access →</button>
              </div>
              
              <div class="space-y-2">
                <div class="flex items-center space-x-2">
                  <span class="text-green-500 text-sm">✓</span>
                  <span class="text-sm text-primary-dark">Vital monitoring</span>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="text-green-500 text-sm">✓</span>
                  <span class="text-sm text-primary-dark">Medication admin</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Doctor Card -->
          <div 
            class="group glass-card gradient-card hover-glow cursor-pointer animate-fade-in-up animate-delay-400"
            @click="navigateTo('/doctor', $event)"
          >
            <div class="p-5">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl flex items-center justify-center">
                    <span class="text-2xl">👨‍⚕️</span>
                  </div>
                  <div>
                    <h4 class="text-lg font-bold text-primary-dark">Doctor</h4>
                    <p class="text-xs text-secondary">Medical Diagnosis</p>
                  </div>
                </div>
                <button class="btn-gradient-primary text-sm px-3 py-2">Access →</button>
              </div>
              
              <div class="space-y-2">
                <div class="flex items-center space-x-2">
                  <span class="text-green-500 text-sm">✓</span>
                  <span class="text-sm text-primary-dark">EMR access</span>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="text-green-500 text-sm">✓</span>
                  <span class="text-sm text-primary-dark">Prescriptions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Staff Kiosk Access -->
      <div class="mb-12">
        <div class="mb-6">
          <h3 class="text-xl font-bold text-primary-dark mb-2">Staff Access</h3>
          <p class="text-sm text-gray-600">
            For office staff managing queues.
          </p>
        </div>
        
        <!-- Staff Card -->
        <div 
          class="group glass-card gradient-card hover-glow cursor-pointer animate-fade-in-up"
          @click="navigateTo('/office-kiosk', $event)"
        >
          <div class="p-5">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="w-14 h-14 bg-gradient-to-br from-orange-100 to-orange-50 rounded-xl flex items-center justify-center">
                  <span class="text-2xl">🏢</span>
                </div>
                <div>
                  <h4 class="text-lg font-bold text-primary-dark">Office Queue Management</h4>
                  <p class="text-xs text-secondary">Billing, Claims, Admitting, Cashier</p>
                  <p class="text-xs text-orange-600 mt-1">Staff login required</p>
                </div>
              </div>
              <button class="btn-gradient-primary text-sm px-4 py-2">Staff Login →</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Services -->
      <div class="glass-card p-6 mb-12">
        <h3 class="text-xl font-bold text-primary-dark mb-6 text-center">Our Services</h3>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <div class="text-2xl mb-2 text-blue-600">🏥</div>
            <h4 class="text-sm font-bold text-primary-dark mb-1">Emergency Care</h4>
            <p class="text-xs text-secondary">24/7 services</p>
          </div>
          
          <div class="bg-green-50 p-4 rounded-xl border border-green-100">
            <div class="text-2xl mb-2 text-green-600">🔬</div>
            <h4 class="text-sm font-bold text-primary-dark mb-1">Laboratory</h4>
            <p class="text-xs text-secondary">Diagnostics</p>
          </div>
          
          <div 
            class="bg-purple-50 p-4 rounded-xl border border-purple-100 cursor-pointer hover:bg-purple-100 transition-colors"
            @click="navigateTo('/kiosk', $event)"
          >
            <div class="text-2xl mb-2 text-purple-600">🩺</div>
            <h4 class="text-sm font-bold text-primary-dark mb-1">Queing</h4>
            <p class="text-xs text-secondary">Specialists</p>
          </div>
          
          <div class="bg-orange-50 p-4 rounded-xl border border-orange-100">
            <div class="text-2xl mb-2 text-orange-600">💊</div>
            <h4 class="text-sm font-bold text-primary-dark mb-1">Pharmacy</h4>
            <p class="text-xs text-secondary">Medicines</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import EnhancedNav from '../components/Layout/EnhancedNav.vue'

const router = useRouter()

const navigateTo = (path, event) => {
  const card = event?.currentTarget
  if (card) {
    card.style.transform = 'scale(0.98)'
    card.style.backgroundColor = 'rgba(37, 99, 235, 0.05)'
    
    setTimeout(() => {
      router.push(path)
    }, 150)
  } else {
    router.push(path)
  }
}
</script>

<style scoped>
@media (max-width: 768px) {
  .glass-card {
    padding: 1rem !important;
  }
}
</style>

