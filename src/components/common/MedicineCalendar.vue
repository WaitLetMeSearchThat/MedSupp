<template>
  <div class="bg-white rounded-xl shadow-lg p-6">
    <!-- No Patient Selected State -->
    <div v-if="!patientId || patientId === ''" class="text-center py-16">
      <div class="text-6xl mb-4">👤</div>
      <h3 class="text-xl font-semibold text-gray-700 mb-2">No Patient Selected</h3>
      <p class="text-gray-500 mb-6">Please select a patient to view their medication schedule</p>
      <div class="inline-block px-6 py-3 bg-blue-100 text-blue-700 rounded-lg">
        <span class="font-medium">Patient ID: N/A</span>
      </div>
    </div>

    <!-- Medicine Calendar Content -->
    <div v-else>
      <!-- Header Section -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h3 class="text-2xl font-bold text-gray-800">Medicine Intake Calendar</h3>
          <p class="text-gray-600 text-sm mt-1">Manage your medication schedule and tracking</p>
        </div>
        <div class="mt-4 md:mt-0 flex items-center gap-4">
          <!-- Add Medicine Button -->
          <button
            @click="openAddMedicineModal"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Medicine
          </button>
          <!-- Legend -->
          <div class="flex items-center gap-3 text-xs">
            <div class="flex items-center gap-1">
              <span class="w-3 h-3 rounded-full bg-green-500"></span>
              <span>Taken</span>
            </div>
            <div class="flex items-center gap-1">
              <span class="w-3 h-3 rounded-full bg-yellow-500"></span>
              <span>Pending</span>
            </div>
            <div class="flex ite  ms-center gap-1">
              <span class="w-3 h-3 rounded-full bg-red-500"></span>
              <span>Overdue</span>
            </div>
            <div class="flex items-center gap-1">
              <span class="w-3 h-3 rounded-full bg-gray-400"></span>
              <span>Skipped</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content: Calendar + Medicine Schedule Side by Side -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <!-- Left: Monthly Calendar -->
        <div class="lg:col-span-1">
          <div class="bg-gray-50 rounded-xl p-4">
            <!-- Calendar Header -->
          <div class="flex items-center justify-between mb-4">
            <button
              @click="previousMonth"
              class="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h4 class="text-lg font-semibold text-gray-800">{{ currentMonthYear }}</h4>
            <button
              @click="nextMonth"
              class="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <!-- Calendar Navigation -->
          <div class="flex gap-2 mb-4">
            <button
              v-for="month in quickMonths"
              :key="month.value"
              @click="selectMonth(month.value)"
              class="flex-1 px-2 py-1.5 text-xs rounded-lg transition-all"
              :class="currentMonth === month.value
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'"
            >
              {{ month.label }}
            </button>
          </div>

          <!-- Day Headers -->
          <div class="grid grid-cols-7 gap-1 mb-2">
            <div
              v-for="day in dayHeaders"
              :key="day"
              class="text-center text-xs font-medium text-gray-500 py-2"
            >
              {{ day }}
            </div>
          </div>

          <!-- Calendar Grid -->
          <div class="grid grid-cols-7 gap-1">
            <!-- Empty cells for days before month starts -->
            <div
              v-for="n in firstDayOfMonth"
              :key="'empty-' + n"
              class="p-2"
            ></div>

            <!-- Calendar Days -->
            <button
              v-for="day in calendarDays"
              :key="day.date"
              @click="selectDate(day.date)"
              class="relative p-2 rounded-lg text-sm transition-all duration-200"
              :class="getDayButtonClass(day)"
            >
              <span :class="day.isToday ? 'font-bold text-blue-600' : ''">{{ day.day }}</span>

              <!-- Status Indicators -->
              <div v-if="day.hasMeds" class="flex justify-center gap-0.5 mt-1">
                <span
                  v-if="day.takenCount > 0"
                  class="w-1.5 h-1.5 rounded-full bg-green-500"
                  :title="day.takenCount + ' taken'"
                ></span>
                <span
                  v-if="day.pendingCount > 0"
                  class="w-1.5 h-1.5 rounded-full bg-yellow-500"
                  :title="day.pendingCount + ' pending'"
                ></span>
                <span
                  v-if="day.overdueCount > 0"
                  class="w-1.5 h-1.5 rounded-full bg-red-500"
                  :title="day.overdueCount + ' overdue'"
                ></span>
              </div>

              <!-- Today Badge -->
              <span
                v-if="day.isToday"
                class="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center"
              >
                {{ day.day }}
              </span>
            </button>
          </div>

          <!-- Quick Stats for Selected Month -->
          <div class="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
            <h5 class="text-sm font-semibold text-gray-700 mb-3">Month Overview</h5>
            <div class="grid grid-cols-4 gap-3 text-center">
              <div class="bg-white rounded-lg p-2 shadow-sm">
                <div class="text-xl font-bold text-green-600">{{ monthStats.taken }}</div>
                <div class="text-xs text-gray-500">Taken</div>
              </div>
              <div class="bg-white rounded-lg p-2 shadow-sm">
                <div class="text-xl font-bold text-yellow-600">{{ monthStats.pending }}</div>
                <div class="text-xs text-gray-500">Pending</div>
              </div>
              <div class="bg-white rounded-lg p-2 shadow-sm">
                <div class="text-xl font-bold text-red-600">{{ monthStats.overdue }}</div>
                <div class="text-xs text-gray-500">Overdue</div>
              </div>
              <div class="bg-white rounded-lg p-2 shadow-sm">
                <div class="text-xl font-bold text-gray-600">{{ monthStats.skipped }}</div>
            </div>
          </div>
        </div>

        <!-- Right: Medicine Schedule with Time and Status -->
        <div class="lg:col-span-2">
          <!-- Selected Date Header -->
          <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 mb-4 text-white">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-xl font-bold">{{ formatSelectedDateFull }}</h4>
                <p class="text-blue-100 text-sm mt-1">
                  {{ selectedDayMedications.length }} medication{{ selectedDayMedications.length !== 1 ? 's' : '' }} scheduled
                </p>
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold">{{ currentTime }}</div>
                <div class="text-blue-100 text-sm">{{ dayOfWeek }}</div>
              </div>
            </div>
          </div>

          <!-- No Medications Message -->
          <div v-if="selectedDayMedications.length === 0" class="text-center py-12 bg-gray-50 rounded-xl">
            <div class="text-5xl mb-3">💊</div>
            <p class="text-gray-500">No medications scheduled for this day.</p>
            <p class="text-sm text-gray-400 mt-1">Click "Add Medicine" to prescribe a new medication.</p>
          </div>

          <!-- Medicine Schedule Cards -->
          <div v-else class="space-y-3">
            <div
              v-for="med in selectedDayMedications"
              :key="`${med.id}-${med.time}`"
              class="bg-gray-50 rounded-xl p-4 border-l-4 transition-all duration-300 hover:shadow-md relative"
              :class="getMedicationBorderClass(med)"
            >
              <!-- Edit/Delete Actions -->
              <div class="absolute top-2 right-2 flex gap-1">
                <button
                  @click.stop="openEditMedicineModal(med)"
                  class="p-1.5 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  title="Edit Medicine"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  @click.stop="deleteMedicine(med.id)"
                  class="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  title="Delete Medicine"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pr-12">
                <!-- Medication Info -->
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <h5 class="text-lg font-semibold text-gray-800">{{ med.name }}</h5>
                    <span class="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                      {{ med.dosage }}
                    </span>
                    <span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                      {{ med.frequency }}
                    </span>
                  </div>

                  <!-- Time Schedule with Status -->
                  <div class="flex items-center gap-3 mb-2">
                    <div class="flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg shadow-sm">
                      <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span class="font-medium text-gray-700">{{ med.time }}</span>
                    </div>
                    <span v-if="isCurrentTimeInRange(med.time)" class="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full animate-pulse">
                      Due Now
                    </span>
                    <span v-if="med.takenAt" class="text-xs text-gray-500">
                      ✓ Taken at {{ formatTakenTime(med.takenAt) }}
                    </span>
                  </div>

                  <!-- Instructions -->
                  <p class="text-sm text-gray-500">{{ med.instructions || 'Take as prescribed' }}</p>
                </div>

                <!-- Action Buttons -->
                <div class="flex items-center gap-3">
                  <!-- Learn More Button -->
                  <button
                    @click.stop="openMedicineDetails(med)"
                    class="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium flex items-center gap-1"
                    title="Learn more about this medication"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Learn More
                  </button>

                  <!-- Status Badge -->
                  <div
                    class="flex items-center gap-2 px-4 py-2 rounded-lg"
                    :class="getStatusBadgeClass(med)"
                  >
                    <span v-if="med.status === 'taken'" class="text-green-600">
                      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                      </svg>
                    </span>
                    <span v-else-if="med.status === 'pending'" class="text-yellow-600">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <span v-else-if="med.status === 'overdue'" class="text-red-600">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </span>
                    <span v-else class="text-gray-500">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </span>
                    <span class="font-medium text-sm capitalize">{{ med.status }}</span>
                  </div>

                  <!-- Action Buttons -->
                  <div class="flex gap-2">
                    <button
                      v-if="med.status !== 'taken'"
                      @click="markAsTaken(med)"
                      class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium flex items-center gap-1"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Take
                    </button>
                    <button
                      v-if="med.status === 'pending' || med.status === 'overdue'"
                      @click="skipMedication(med)"
                      class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
                    >
                      Skip
                    </button>
                    <button
                      v-if="med.status === 'taken'"
                      @click="undoMedication(med)"
                      class="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                    >
                      Undo
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Day Summary -->
            <div class="mt-4 p-4 bg-white rounded-xl border border-gray-200">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-6">
                  <div class="text-center">
                    <div class="text-2xl font-bold text-green-600">{{ takenCount }}</div>
                    <div class="text-xs text-gray-500">Taken</div>
                  </div>
                  <div class="text-center">
                    <div class="text-2xl font-bold text-yellow-600">{{ pendingCount }}</div>
                    <div class="text-xs text-gray-500">Pending</div>
                  </div>
                  <div class="text-center">
                    <div class="text-2xl font-bold text-red-600">{{ overdueCount }}</div>
                    <div class="text-xs text-gray-500">Overdue</div>
                  </div>
                  <div class="text-center">
                    <div class="text-2xl font-bold text-gray-500">{{ skippedCount }}</div>
                    <div class="text-xs text-gray-500">Skipped</div>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-sm text-gray-500">Progress</div>
                  <div class="flex items-center gap-2">
                    <div class="w-32 h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        class="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
                        :style="{ width: `${completionRate}%` }"
                      ></div>
                    </div>
                    <span class="font-semibold text-green-600">{{ completionRate }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div v-if="showConfirmationModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
        <div class="p-6">
          <div class="flex items-center mb-4">
            <div class="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">Confirm Medication</h3>
              <p class="text-sm text-gray-500">Record your medication intake</p>
            </div>
          </div>

          <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <span class="text-2xl">💊</span>
              </div>
              <div>
                <p class="font-bold text-gray-800">{{ selectedMed?.name }}</p>
                <p class="text-sm text-gray-600">{{ selectedMed?.dosage }} - {{ selectedMed?.time }}</p>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              <input type="checkbox" v-model="confirmationChecked" class="mr-2">
              I confirm that I have taken this medication as prescribed
            </label>
          </div>

          <div class="flex gap-3">
            <button
              @click="closeConfirmationModal"
              class="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              @click="confirmAndRecord"
              :disabled="!confirmationChecked"
              class="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed font-medium"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add/Edit Medicine Modal -->
    <div v-if="showMedicineModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-bold text-gray-800">{{ editingMedicine ? 'Edit Medicine' : 'Add New Medicine' }}</h3>
              <p class="text-sm text-gray-500">{{ editingMedicine ? 'Update medication details' : 'Prescribe a new medication' }}</p>
            </div>
            <button
              @click="closeMedicineModal"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="saveMedicine" class="space-y-4">
            <!-- Medicine Name -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Medicine Name *</label>
              <input
                v-model="medicineForm.name"
                type="text"
                required
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Lisinopril"
              >
            </div>

            <!-- Dosage -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Dosage *</label>
              <input
                v-model="medicineForm.dosage"
                type="text"
                required
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 10mg"
              >
            </div>

            <!-- Frequency -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Frequency *</label>
              <select
                v-model="medicineForm.frequency"
                required
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
                <option value="Four times daily">Four times daily</option>
                <option value="Every 4 hours">Every 4 hours</option>
                <option value="Every 6 hours">Every 6 hours</option>
                <option value="Every 8 hours">Every 8 hours</option>
                <option value="As needed">As needed (PRN)</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>

            <!-- Times -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Time(s) *</label>
              <div class="space-y-2">
                <div v-for="(time, index) in medicineForm.times" :key="index" class="flex items-center gap-2">
                  <input
                    v-model="medicineForm.times[index]"
                    type="time"
                    required
                    class="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                  <button
                    v-if="medicineForm.times.length > 1"
                    @click="removeTime(index)"
                    type="button"
                    class="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <button
                  @click="addTime"
                  type="button"
                  class="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                >
                  + Add Another Time
                </button>
              </div>
            </div>

            <!-- Days -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Days *</label>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="day in allDays"
                  :key="day.value"
                  @click="toggleDay(day.value)"
                  type="button"
                  class="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                  :class="medicineForm.days.includes(day.value)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
                >
                  {{ day.label }}
                </button>
              </div>
            </div>

            <!-- Instructions -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Instructions</label>
              <textarea
                v-model="medicineForm.instructions"
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
                placeholder="e.g., Take with food"
              ></textarea>
            </div>

            <!-- Actions -->
            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="closeMedicineModal"
                class="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-medium"
              >
                {{ editingMedicine ? 'Update' : 'Add' }} Medicine
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Medicine Details Modal -->
    <div v-if="showMedicineDetailsModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-2xl shadow-xl max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto">
        <!-- Header -->
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <span class="text-3xl">💊</span>
              </div>
              <div>
                <h3 class="text-2xl font-bold">{{ selectedMedicineInfo?.name }}</h3>
                <p class="text-blue-100">{{ selectedMedicineInfo?.category }}</p>
                <span class="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-sm">
                  {{ selectedMedicineInfo?.dosage }}
                </span>
              </div>
            </div>
            <button
              @click="closeMedicineDetailsModal"
              class="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Content -->
        <div class="p-6 space-y-6" v-if="selectedMedicineInfo">
          <!-- Description -->
          <div>
            <h4 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</h4>
            <p class="text-gray-700">{{ selectedMedicineInfo.description }}</p>
          </div>

          <!-- Instructions -->
          <div class="bg-blue-50 rounded-xl p-4">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <div>
                <h4 class="font-semibold text-blue-800 mb-1">How to Take</h4>
                <p class="text-blue-700">{{ selectedMedicineInfo.instructions }}</p>
              </div>
            </div>
          </div>

          <!-- Side Effects -->
          <div>
            <h4 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Possible Side Effects</h4>
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-2">
              <li
                v-for="effect in selectedMedicineInfo.sideEffects"
                :key="effect"
                class="flex items-center gap-2 text-gray-700"
              >
                <span class="w-2 h-2 bg-yellow-400 rounded-full"></span>
                {{ effect }}
              </li>
            </ul>
          </div>

          <!-- Warnings -->
          <div class="bg-red-50 rounded-xl p-4">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-red-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h4 class="font-semibold text-red-800 mb-2">Important Warnings</h4>
                <ul class="space-y-1">
                  <li
                    v-for="(warning, index) in selectedMedicineInfo.warnings"
                    :key="index"
                    class="flex items-start gap-2 text-red-700 text-sm"
                  >
                    <span class="mt-1.5">•</span>
                    {{ warning }}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Storage -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-gray-50 rounded-xl p-4">
              <div class="flex items-center gap-2 mb-2">
                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <h4 class="font-semibold text-gray-800">Storage</h4>
              </div>
              <p class="text-gray-600 text-sm">{{ selectedMedicineInfo.storage }}</p>
            </div>

            <div class="bg-gray-50 rounded-xl p-4">
              <div class="flex items-center gap-2 mb-2">
                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h4 class="font-semibold text-gray-800">Missed Dose</h4>
              </div>
              <p class="text-gray-600 text-sm">{{ selectedMedicineInfo.missedDose }}</p>
            </div>
          </div>

          <!-- Drug Interactions -->
          <div>
            <h4 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Drug Interactions</h4>
            <ul class="space-y-1">
              <li
                v-for="(interaction, index) in selectedMedicineInfo.interactions"
                :key="index"
                class="flex items-start gap-2 text-gray-700 text-sm"
              >
                <span class="mt-1.5 text-purple-500">•</span>
                {{ interaction }}
              </li>
            </ul>
          </div>

          <!-- Additional Info -->
          <div class="border-t pt-4">
            <p class="text-sm text-gray-500 italic">{{ selectedMedicineInfo.additionalInfo }}</p>
          </div>

          <!-- Close Button -->
          <div class="flex justify-end pt-4 border-t">
            <button
              @click="closeMedicineDetailsModal"
              class="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>    </div>
    </div>    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { usePatients } from '../../composables/usePatients'
import { getMedicineInfo } from '../../constants/medicineDatabase.js'

// Medicine details modal state
const showMedicineDetailsModal = ref(false)
const selectedMedicineInfo = ref(null)

// Open medicine details modal
const openMedicineDetails = (med) => {
  const info = getMedicineInfo(med.name)
  if (info) {
    selectedMedicineInfo.value = {
      ...info,
      dosage: med.dosage // Use the prescribed dosage
    }
  } else {
    // Create a generic entry if not found in database
    selectedMedicineInfo.value = {
      name: med.name,
      dosage: med.dosage,
      description: 'This medication information is not yet available in our database. Please consult your healthcare provider for more details.',
      instructions: med.instructions || 'Take as prescribed by your doctor.',
      sideEffects: ['Information not available'],
      warnings: ['Consult your doctor or pharmacist for warnings specific to this medication.'],
      storage: 'Store as directed on the prescription label or consult your pharmacist.',
      missedDose: 'Take as soon as you remember. If it is almost time for your next dose, skip the missed dose and continue with your regular schedule. Do not double the dose.',
      interactions: ['Consult your doctor or pharmacist about potential drug interactions.'],
      additionalInfo: 'This medication was not found in our comprehensive medicine database. For accurate information, please contact your healthcare provider.'
    }
  }
  showMedicineDetailsModal.value = true
}

// Close medicine details modal
const closeMedicineDetailsModal = () => {
  showMedicineDetailsModal.value = false
  selectedMedicineInfo.value = null
}

const props = defineProps({
  patientId: {
    type: String,
    required: true,
  },
})

const {
  medicationSchedule,
  addMedication,
  updateMedication,
  deleteMedication
} = usePatients()

// Calendar state
const currentDate = ref(new Date())
const selectedDate = ref(new Date().toISOString().split('T')[0])
const currentTimeStr = ref(new Date())

// Modal state
const showConfirmationModal = ref(false)
const showMedicineModal = ref(false)
const selectedMed = ref(null)
const confirmationChecked = ref(false)
const editingMedicine = ref(null)

let timeIntervalId

// Day headers
const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// All days for selection
const allDays = [
  { value: 'Sun', label: 'Sun' },
  { value: 'Mon', label: 'Mon' },
  { value: 'Tue', label: 'Tue' },
  { value: 'Wed', label: 'Wed' },
  { value: 'Thu', label: 'Thu' },
  { value: 'Fri', label: 'Fri' },
  { value: 'Sat', label: 'Sat' },
]

// Quick months for navigation
const quickMonths = [
  { value: 0, label: 'Jan' },
  { value: 1, label: 'Feb' },
  { value: 2, label: 'Mar' },
  { value: 3, label: 'Apr' },
  { value: 4, label: 'May' },
  { value: 5, label: 'Jun' },
  { value: 6, label: 'Jul' },
  { value: 7, label: 'Aug' },
  { value: 8, label: 'Sep' },
  { value: 9, label: 'Oct' },
  { value: 10, label: 'Nov' },
  { value: 11, label: 'Dec' },
]

// Medicine form data
const medicineForm = ref({
  name: '',
  dosage: '',
  frequency: 'Once daily',
  times: ['08:00'],
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  instructions: ''
})

// Current month and year
const currentMonth = computed(() => currentDate.value.getMonth())
const currentYear = computed(() => currentDate.value.getFullYear())
const currentMonthYear = computed(() => {
  return currentDate.value.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
})

// First day of month (0-6)
const firstDayOfMonth = computed(() => {
  return new Date(currentYear.value, currentMonth.value, 1).getDay()
})

// Days in current month
const daysInMonth = computed(() => {
  return new Date(currentYear.value, currentMonth.value + 1, 0).getDate()
})

// Generate calendar days
const calendarDays = computed(() => {
  const days = []
  const today = new Date()
  const todayStr = today.toISOString().split('T')[0]

  for (let day = 1; day <= daysInMonth.value; day++) {
    const dateStr = `${currentYear.value}-${String(currentMonth.value + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const summary = getDaySummary(dateStr)

    days.push({
      day,
      date: dateStr,
      isToday: dateStr === todayStr,
      hasMeds: summary.total > 0,
      takenCount: summary.taken,
      pendingCount: summary.pending,
      overdueCount: summary.overdue,
    })
  }

  return days
})

// Helper functions
const getShortDayName = (dateStr) => {
  const date = new Date(dateStr)
  const shortNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return shortNames[date.getDay()]
}

const getDaySummary = (dateStr) => {
  const shortDay = getShortDayName(dateStr)
  const meds = medicationSchedule.value[props.patientId] || []

  const dayMeds = meds.filter(med => med.days.includes(shortDay))
  const total = dayMeds.reduce((sum, med) => sum + med.times.length, 0)

  let taken = 0, pending = 0, overdue = 0, skipped = 0

  dayMeds.forEach(med => {
    med.times.forEach(time => {
      const dateTimeKey = `${dateStr}T${time}`
      const takenRecord = med.takenTimes ? med.takenTimes[dateTimeKey] : null

      if (takenRecord) {
        if (takenRecord.taken) taken++
        else if (takenRecord.skipped) skipped++
      } else {
        const scheduledDateTime = new Date(dateTimeKey)
        const now = new Date()
        if (scheduledDateTime < now && (now - scheduledDateTime) > 3600000) {
          overdue++
        } else {
          pending++
        }
      }
    })
  })

  return { total, taken, pending, overdue, skipped }
}

// Month navigation
const previousMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1)
}

const nextMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1)
}

const selectMonth = (month) => {
  currentDate.value = new Date(currentYear.value, month, 1)
}

// Date selection
const selectDate = (date) => {
  selectedDate.value = date
}

// Day button styling
const getDayButtonClass = (day) => {
  const isSelected = day.date === selectedDate.value
  const hasMeds = day.hasMeds

  if (isSelected) {
    return 'bg-blue-500 text-white shadow-lg transform scale-105'
  }
  if (day.isToday) {
    return 'bg-blue-100 text-blue-700 font-semibold'
  }
  if (hasMeds) {
    return 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
  }
  return 'bg-gray-100 text-gray-400 hover:bg-gray-200'
}

// Selected day medications
const selectedDayMedications = computed(() => {
  const meds = medicationSchedule.value[props.patientId] || []
  const selectedDayName = getShortDayName(selectedDate.value)

  return meds
    .filter(med => med.days.includes(selectedDayName))
    .flatMap(med => {
      return med.times.map(time => {
        const dateTimeKey = `${selectedDate.value}T${time}`
        const takenRecord = med.takenTimes ? med.takenTimes[dateTimeKey] : null
        const isTaken = takenRecord && takenRecord.taken
        const isSkipped = takenRecord && takenRecord.skipped
        const scheduledDateTime = new Date(`${selectedDate.value}T${time}`)
        const now = new Date()

        let status = 'pending'

        if (isTaken) {
          status = 'taken'
        } else if (isSkipped) {
          status = 'skipped'
        } else if (scheduledDateTime < now && (now - scheduledDateTime) > 3600000) {
          status = 'overdue'
        }

        return {
          ...med,
          time,
          status,
          takenAt: takenRecord ? takenRecord.timestamp : null
        }
      })
    })
})

// Month stats
const monthStats = computed(() => {
  const meds = medicationSchedule.value[props.patientId] || []
  let taken = 0, pending = 0, overdue = 0, skipped = 0

  meds.forEach(med => {
    med.days.forEach(day => {
      const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(day)
      for (let d = 1; d <= daysInMonth.value; d++) {
        const date = new Date(currentYear.value, currentMonth.value, d)
        if (date.getDay() === dayIndex) {
          med.times.forEach(time => {
            const dateTimeKey = `${date.toISOString().split('T')[0]}T${time}`
            const takenRecord = med.takenTimes ? med.takenTimes[dateTimeKey] : null

            if (takenRecord) {
              if (takenRecord.taken) taken++
              else if (takenRecord.skipped) skipped++
            } else {
              const scheduledDateTime = new Date(dateTimeKey)
              const now = new Date()
              if (scheduledDateTime < now && (now - scheduledDateTime) > 3600000) {
                overdue++
              } else {
                pending++
              }
            }
          })
        }
      }
    })
  })

  return { taken, pending, overdue, skipped }
})

// Current time
const currentTime = computed(() => {
  return currentTimeStr.value.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
})

// Day of week
const dayOfWeek = computed(() => {
  return selectedDate.value ? new Date(selectedDate.value).toLocaleDateString('en-US', { weekday: 'long' }) : ''
})

// Format selected date full
const formatSelectedDateFull = computed(() => {
  if (!selectedDate.value) return ''
  const date = new Date(selectedDate.value)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

// Taken count for selected day
const takenCount = computed(() => {
  return selectedDayMedications.value.filter(med => med.status === 'taken').length
})

// Pending count for selected day
const pendingCount = computed(() => {
  return selectedDayMedications.value.filter(med => med.status === 'pending').length
})

// Overdue count for selected day
const overdueCount = computed(() => {
  return selectedDayMedications.value.filter(med => med.status === 'overdue').length
})

// Skipped count for selected day
const skippedCount = computed(() => {
  return selectedDayMedications.value.filter(med => med.status === 'skipped').length
})

// Completion rate for selected day
const completionRate = computed(() => {
  const total = selectedDayMedications.value.length
  if (total === 0) return 0
  return Math.round((takenCount.value / total) * 100)
})

// Get medication border class
const getMedicationBorderClass = (med) => {
  switch (med.status) {
    case 'taken': return 'border-l-green-500'
    case 'pending': return 'border-l-yellow-500'
    case 'overdue': return 'border-l-red-500'
    case 'skipped': return 'border-l-gray-500'
    default: return 'border-l-gray-300'
  }
}

// Get status badge class
const getStatusBadgeClass = (med) => {
  switch (med.status) {
    case 'taken': return 'bg-green-100 text-green-800'
    case 'pending': return 'bg-yellow-100 text-yellow-800'
    case 'overdue': return 'bg-red-100 text-red-800'
    case 'skipped': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

// Format taken time
const formatTakenTime = (timestamp) => {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Check if current time is in range for due now
const isCurrentTimeInRange = (time) => {
  const now = new Date()
  const medTime = new Date(`${selectedDate.value}T${time}`)
  const diff = Math.abs(now - medTime)
  return diff <= 1800000 // 30 minutes
}

// Modal functions
const openAddMedicineModal = () => {
  editingMedicine.value = null
  medicineForm.value = {
    name: '',
    dosage: '',
    frequency: 'Once daily',
    times: ['08:00'],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    instructions: ''
  }
  showMedicineModal.value = true
}

const openEditMedicineModal = (med) => {
  editingMedicine.value = med
  medicineForm.value = {
    name: med.name,
    dosage: med.dosage,
    frequency: med.frequency,
    times: [...med.times],
    days: [...med.days],
    instructions: med.instructions || ''
  }
  showMedicineModal.value = true
}

const closeMedicineModal = () => {
  showMedicineModal.value = false
  editingMedicine.value = null
}

const closeConfirmationModal = () => {
  showConfirmationModal.value = false
  selectedMed.value = null
  confirmationChecked.value = false
}

// Form functions
const addTime = () => {
  medicineForm.value.times.push('08:00')
}

const removeTime = (index) => {
  medicineForm.value.times.splice(index, 1)
}

const toggleDay = (day) => {
  const index = medicineForm.value.days.indexOf(day)
  if (index > -1) {
    medicineForm.value.days.splice(index, 1)
  } else {
    medicineForm.value.days.push(day)
  }
}

// Save medicine
const saveMedicine = () => {
  const medicineData = {
    ...medicineForm.value,
    id: editingMedicine.value ? editingMedicine.value.id : Date.now().toString(),
    takenTimes: editingMedicine.value ? editingMedicine.value.takenTimes : {}
  }

  if (editingMedicine.value) {
    updateMedication(props.patientId, medicineData)
  } else {
    addMedication(props.patientId, medicineData)
  }

  closeMedicineModal()
}

// Medication actions
const markAsTaken = (med) => {
  selectedMed.value = med
  showConfirmationModal.value = true
}

const confirmAndRecord = () => {
  if (!selectedMed.value || !confirmationChecked.value) return

  const dateTimeKey = `${selectedDate.value}T${selectedMed.value.time}`
  const takenRecord = {
    taken: true,
    timestamp: new Date().toISOString(),
    skipped: false
  }

  const updatedMed = {
    ...selectedMed.value,
    takenTimes: {
      ...selectedMed.value.takenTimes,
      [dateTimeKey]: takenRecord
    }
  }

  updateMedication(props.patientId, updatedMed)

  closeConfirmationModal()
}

const skipMedication = (med) => {
  const dateTimeKey = `${selectedDate.value}T${med.time}`
  const takenRecord = {
    taken: false,
    timestamp: new Date().toISOString(),
    skipped: true
  }

  const updatedMed = {
    ...med,
    takenTimes: {
      ...med.takenTimes,
      [dateTimeKey]: takenRecord
    }
  }

  updateMedication(props.patientId, updatedMed)
}

const undoMedication = (med) => {
  const dateTimeKey = `${selectedDate.value}T${med.time}`
  const updatedTakenTimes = { ...med.takenTimes }
  delete updatedTakenTimes[dateTimeKey]

  const updatedMed = {
    ...med,
    takenTimes: updatedTakenTimes
  }

  updateMedication(props.patientId, updatedMed)
}

const deleteMedicine = (medId) => {
  deleteMedication(props.patientId, medId)
}

// Lifecycle
onMounted(() => {
  timeIntervalId = setInterval(() => {
    currentTimeStr.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  if (timeIntervalId) {
    clearInterval(timeIntervalId)
  }
})
</script>
