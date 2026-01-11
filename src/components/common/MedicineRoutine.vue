<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <!-- Header with Sound Toggle -->
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-xl font-semibold text-gray-800">Medicine Intake Routine</h3>
      <button 
        @click="toggleSound"
        class="flex items-center px-3 py-2 rounded-lg"
        :class="soundEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'"
      >
        <svg v-if="soundEnabled" class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
        </svg>
        <svg v-else class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-.293.707L14.293 17a1 1 0 01-.293.707H5.293a1 1 0 01-.293-.707L3.293 7a1 1 0 011.414-1.414L9 10.586V3a1 1 0 011.414-.414zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
          <path d="M13.5 8.5a5.5 5.5 0 00-6.95-4.95A5.5 5.5 0 0012 16a5.5 5.5 0 005.5-5.5 5.5 5.5 0 00-4.95-6.95z" />
        </svg>
        {{ soundEnabled ? 'Alarm On' : 'Alarm Off' }}
      </button>
    </div>

    <!-- Active Alarms Section -->
    <div v-if="activeAlarms.length > 0" class="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
      <div class="flex items-center mb-3">
        <svg class="w-6 h-6 text-red-500 animate-pulse mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
        </svg>
        <h4 class="text-lg font-semibold text-red-700">Medications Due Now!</h4>
      </div>
      <div class="space-y-2">
        <div v-for="alarm in activeAlarms" :key="alarm.id" 
             class="flex justify-between items-center bg-white rounded-lg p-3 shadow-sm">
          <div>
            <p class="font-medium text-gray-800">{{ alarm.name }} - {{ alarm.dosage }}</p>
            <p class="text-sm text-gray-600">Scheduled for {{ alarm.scheduledTime }}</p>
          </div>
          <div class="flex space-x-2">
            <button 
              @click="snoozeAlarm(alarm.id)"
              class="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 text-sm"
            >
              Snooze 5min
            </button>
            <button 
              @click="confirmMedication(alarm.id)"
              class="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 text-sm"
            >
              Take Now
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- No Routine Message -->
    <div v-if="routine.length === 0" class="text-gray-500">No medicine routine set for this patient.</div>
    
    <!-- Medication List -->
    <div v-else class="space-y-4">
      <div v-for="med in routine" :key="med.id" 
           class="border border-gray-200 rounded-lg p-4 transition-all duration-300"
           :class="{ 
             'bg-yellow-50 border-yellow-500': isDue(med),
             'bg-red-50 border-red-300': isOverdue(med),
             'bg-white': !isDue(med) && !isOverdue(med)
           }">
        <div class="flex justify-between items-center mb-2">
          <h4 class="font-medium text-lg text-gray-800">{{ med.name }} - {{ med.dosage }}</h4>
          <div class="flex items-center space-x-2">
            <span v-if="isOverdue(med)" class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
              Overdue
            </span>
            <span v-else-if="isDue(med)" class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">
              Due Now
            </span>
            <span class="text-sm font-medium text-gray-600">
              {{ med.frequency }}
            </span>
          </div>
        </div>
        
        <!-- Schedule Times -->
        <div class="mb-3">
          <p class="text-sm text-gray-600 mb-1">Schedule:</p>
          <div class="flex flex-wrap gap-2">
            <span v-for="time in med.times" :key="time" 
                  class="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                  :class="{ 'bg-blue-100 text-blue-700': isCurrentTimeInRange(time) }">
              {{ time }}
            </span>
          </div>
        </div>

        <!-- Next Intake Info -->
        <p class="text-sm text-gray-600 mb-3">
          <span v-if="med.lastTaken">
            Last taken: {{ formatLastTaken(med.lastTaken) }}
          </span>
          <span v-else>
            Next intake: {{ formatNextIntake(med) }}
          </span>
        </p>

        <!-- Action Buttons -->
        <div class="flex space-x-2">
          <button v-if="isDue(med) || isOverdue(med)" 
                  @click="openConfirmationModal(med)"
                  class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
            Mark as Taken
          </button>
          <button v-if="!med.lastTaken || isAfterLastTaken(med)" 
                  @click="markAsTaken(med.id)"
                  class="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
            Skip
          </button>
          <button 
            @click="openMedicineDetails(med)"
            class="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors flex items-center gap-1"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            View Details
          </button>
        </div>
      </div>
    </div>

    <!-- Medication History Section -->
    <div v-if="medicationHistory.length > 0" class="mt-8 border-t pt-6">
      <h4 class="text-lg font-semibold text-gray-800 mb-4">Medication History</h4>
      <div class="space-y-2">
        <div v-for="(entry, index) in medicationHistory" :key="index" 
             class="flex justify-between items-center bg-gray-50 rounded-lg p-3">
          <div>
            <p class="font-medium text-gray-800">{{ entry.name }}</p>
            <p class="text-sm text-gray-600">{{ formatDateTime(entry.takenAt) }}</p>
          </div>
          <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
            {{ entry.dosage }}
          </span>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div v-if="showConfirmationModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">Confirm Medication</h3>
              <p class="text-sm text-gray-600">Please confirm you've taken your medication</p>
            </div>
          </div>

          <div class="bg-gray-50 rounded-lg p-4 mb-4">
            <p class="font-medium text-gray-800">{{ selectedMedication?.name }}</p>
            <p class="text-gray-600">{{ selectedMedication?.dosage }}</p>
            <p class="text-sm text-gray-500 mt-2">Scheduled for: {{ formatTimeForDisplay(selectedMedication?.times) }}</p>
          </div>

          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              <input type="checkbox" v-model="confirmationChecked" class="mr-2">
              I confirm that I have taken this medication as prescribed
            </label>
          </div>

          <div class="flex space-x-3">
            <button 
              @click="closeConfirmationModal"
              class="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
            <button 
              @click="confirmAndRecord"
              :disabled="!confirmationChecked"
              class="flex-1 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Medicine Details Modal -->
    <MedicineDetailsModal 
      :isOpen="showDetailsModal" 
      :medicine="selectedMedicineDetails"
      @close="closeDetailsModal"
    />

    <!-- Medicine Alarm Component -->
    <MedicineAlarm 
      :medications="alarmMedications"
      :patientId="patientId"
      @medication-taken="handleMedicationTaken"
      @medication-skipped="handleMedicationSkipped"
      @alarm-triggered="handleAlarmTriggered"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import MedicineDetailsModal from './MedicineDetailsModal.vue';
import MedicineAlarm from './MedicineAlarm.vue';

const props = defineProps({
  patientId: {
    type: String,
    required: true,
  },
});

// Audio context for alarm sound
let audioContext = null;

// Medicine details data
const medicineDetailsData = {
  'Lisinopril': {
    name: 'Lisinopril',
    dosage: '10mg',
    description: 'Lisinopril is an ACE inhibitor used to treat high blood pressure (hypertension) and heart failure. It helps relax blood vessels, making it easier for your heart to pump blood.',
    instructions: 'Take this medication once daily in the morning. Take with or without food. Take at the same time each day for best results. Swallow whole with a glass of water.',
    sideEffects: [
      'Dizziness or lightheadedness',
      'Dry cough',
      'Headache',
      'Fatigue',
      'Nausea',
      'Diarrhea',
    ],
    warnings: [
      'Do not use if pregnant - can harm unborn baby',
      'Avoid potassium supplements or salt substitutes',
      'Rise slowly from sitting or lying position to prevent dizziness',
      'Inform your doctor if you have kidney disease or diabetes',
    ],
    storage: 'Store at room temperature away from moisture and heat. Keep bottle tightly closed when not in use.',
    missedDose: 'If you miss a dose, take it as soon as you remember. If it is almost time for your next dose, skip the missed dose and take only the next scheduled dose. Do not double the dose.',
    interactions: [
      'NSAIDs (ibuprofen, naproxen) may reduce effectiveness',
      'Potassium supplements may increase potassium levels',
      'Diabetes medications may cause low blood sugar',
    ],
    additionalInfo: 'Regular blood pressure monitoring is recommended. Report any persistent cough or swelling of face, lips, tongue, or throat immediately.',
  },
  'Metformin': {
    name: 'Metformin',
    dosage: '500mg',
    description: 'Metformin is a medication used to treat type 2 diabetes mellitus. It helps control blood sugar levels by improving how your body responds to insulin and decreasing sugar production in the liver.',
    instructions: 'Take with meals to reduce stomach upset. Usually taken once or twice daily. Follow your doctor\'s specific dosing instructions carefully.',
    sideEffects: [
      'Nausea and vomiting',
      'Diarrhea',
      'Stomach pain',
      'Metallic taste',
      'Loss of appetite',
      'Lactic acidosis (rare but serious)',
    ],
    warnings: [
      'Avoid excessive alcohol consumption',
      'Stop taking temporarily if having surgery or certain medical procedures',
      'Inform your doctor if you have liver, kidney, or heart problems',
      'Rare risk of lactic acidosis - seek immediate medical attention for muscle pain or weakness',
    ],
    storage: 'Store at room temperature, away from heat, moisture, and light. Keep container tightly closed.',
    missedDose: 'Take the missed dose with your next meal unless it is almost time for your next dose. Never take two doses at once.',
    interactions: [
      'Alcohol increases risk of lactic acidosis',
      'Certain contrast dyes used in X-rays',
      'Cimetidine may increase metformin levels',
    ],
    additionalInfo: 'Maintain a healthy diet and exercise program as recommended by your doctor. Regular blood sugar monitoring is essential.',
  },
  'Amoxicillin': {
    name: 'Amoxicillin',
    dosage: '250mg',
    description: 'Amoxicillin is a penicillin-type antibiotic used to treat various bacterial infections such as ear infections, throat infections, skin infections, and urinary tract infections.',
    instructions: 'Take every 8 hours (3 times daily) as prescribed. Complete the entire course of antibiotics even if you feel better. Take with or without food.',
    sideEffects: [
      'Diarrhea',
      'Nausea',
      'Vomiting',
      'Rash',
      'Stomach pain',
    ],
    warnings: [
      'Complete the full course of treatment',
      'Do not share this medication with others',
      'Allergic reactions can be serious - stop use and seek help if rash, itching, or difficulty breathing occurs',
      'May reduce effectiveness of birth control pills',
    ],
    storage: 'Store at room temperature away from moisture and heat. Do not refrigerate the oral suspension.',
    missedDose: 'Take the missed dose as soon as you remember. If it is almost time for your next dose, skip the missed dose and continue with your regular schedule.',
    interactions: [
      'Probenecid increases amoxicillin levels',
      'May decrease effectiveness of birth control pills',
      'Warfarin may increase bleeding risk',
    ],
    additionalInfo: 'Keep all follow-up appointments with your doctor to ensure the infection is completely cleared.',
  },
  'Vitamin D': {
    name: 'Vitamin D',
    dosage: '1000 IU',
    description: 'Vitamin D is a fat-soluble vitamin essential for calcium absorption and bone health. It helps maintain proper bone mineralization and supports immune system function.',
    instructions: 'Take once daily with a meal containing fat for better absorption. Can be taken at any time of day.',
    sideEffects: [
      'Weakness',
      'Headache',
      'Sleepiness',
      'Nausea',
      'Vomiting',
    ],
    warnings: [
      'Do not exceed recommended dose without doctor\'s supervision',
      'Inform your doctor if you have hypercalcemia, kidney disease, or sarcoidosis',
      'High levels can cause serious health problems',
    ],
    storage: 'Store at room temperature, away from heat and moisture. Keep bottle tightly closed.',
    missedDose: 'Take the missed dose as soon as you remember. If it is almost time for your next dose, skip the missed dose.',
    interactions: [
      'Cholestyramine and orlistat decrease absorption',
      'Phenobarbital and phenytoin increase Vitamin D breakdown',
      'Thiazide diuretics may increase calcium levels',
    ],
    additionalInfo: 'Sun exposure helps your body produce Vitamin D naturally. Discuss with your doctor about testing your Vitamin D levels.',
  },
  'Aspirin': {
    name: 'Aspirin',
    dosage: '81mg',
    description: 'Low-dose aspirin is used to prevent heart attacks and strokes in people at high risk. It works by preventing blood clots from forming in blood vessels.',
    instructions: 'Take once daily with food. Do not crush or chew enteric-coated tablets. Take at the same time each day.',
    sideEffects: [
      'Stomach irritation',
      'Heartburn',
      'Nausea',
      'Easy bruising',
      'Ringing in ears (with high doses)',
    ],
    warnings: [
      'Do not give to children with viral infections (Reye\'s syndrome risk)',
      'Stop use and seek medical help for unusual bleeding or black stools',
      'Inform your doctor before any surgery or dental work',
      'Avoid alcohol which increases stomach bleeding risk',
    ],
    storage: 'Store at room temperature away from moisture. Keep in original container.',
    missedDose: 'Take as soon as you remember. If it is almost time for your next dose, skip the missed dose. Do not double dose.',
    interactions: [
      'Blood thinners increase bleeding risk',
      'NSAIDs may reduce heart protection benefits',
      'Corticosteroids increase stomach bleeding risk',
    ],
    additionalInfo: 'Low-dose aspirin is for long-term prevention. Do not use for pain relief unless directed by your doctor.',
  },
};

// Mock medicine routine data
const mockRoutineData = {
  'P001': [
    { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', times: ['08:00'], lastTaken: null, snoozeUntil: null },
    { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', times: ['08:00', '20:00'], lastTaken: null, snoozeUntil: null },
  ],
  'P002': [
    { id: 3, name: 'Amoxicillin', dosage: '250mg', frequency: 'Three times daily', times: ['08:00', '14:00', '20:00'], lastTaken: null, snoozeUntil: null },
  ],
};

const routine = ref([]);
const currentTime = ref(new Date());
const medicationHistory = ref([]);
const soundEnabled = ref(true);
const showConfirmationModal = ref(false);
const selectedMedication = ref(null);
const confirmationChecked = ref(false);
const activeAlarms = ref([]);
const showDetailsModal = ref(false);
const selectedMedicineDetails = ref(null);
let intervalId;
let alarmTimeoutId;

onMounted(() => {
  // Initialize audio context on user interaction
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  
  // Load routine for the given patientId
  routine.value = mockRoutineData[props.patientId] || [];
  
  // Update current time every minute for due calculation
  intervalId = setInterval(() => {
    currentTime.value = new Date();
    checkAlarms();
  }, 60 * 1000); // Every minute
  
  // Check for alarms immediately
  checkAlarms();
});

onUnmounted(() => {
  clearInterval(intervalId);
  if (alarmTimeoutId) {
    clearTimeout(alarmTimeoutId);
  }
});

// Watch for patient ID changes
watch(() => props.patientId, (newPatientId) => {
  routine.value = mockRoutineData[newPatientId] || [];
  medicationHistory.value = []; // Reset history for new patient
  checkAlarms();
});

// Computed property to get medications that are due
const medicationsDue = computed(() => {
  return routine.value.filter(med => isDue(med));
});

// Check if there are any active alarms
const checkAlarms = () => {
  activeAlarms.value = medicationsDue.value.map(med => {
    const nextTime = getNextScheduledTime(med);
    return {
      ...med,
      scheduledTime: nextTime
    };
  });

  if (activeAlarms.value.length > 0 && soundEnabled.value) {
    triggerAlarm();
  }
};

// Get the next scheduled time for a medication
const getNextScheduledTime = (med) => {
  if (!med.times || med.times.length === 0) return 'Not scheduled';

  const now = currentTime.value;
  
  for (const timeStr of med.times) {
    const [hourStr, minuteStr] = timeStr.split(':');
    const scheduledTime = new Date(now);
    scheduledTime.setHours(parseInt(hourStr, 10), parseInt(minuteStr, 10), 0, 0);

    if (scheduledTime > now) {
      return `Today at ${timeStr}`;
    }
  }

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const firstTimeTomorrow = med.times[0];
  return `Tomorrow at ${firstTimeTomorrow}`;
};

// Trigger alarm sound using Web Audio API
const triggerAlarm = () => {
  if (!soundEnabled.value || !audioContext) return;

  try {
    // Create oscillator for alarm sound
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Set alarm-like sound
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, audioContext.currentTime); // A5
    oscillator.frequency.setValueAtTime(1760, audioContext.currentTime + 0.1); // A6
    oscillator.frequency.setValueAtTime(880, audioContext.currentTime + 0.2); // A5
    oscillator.frequency.setValueAtTime(1760, audioContext.currentTime + 0.3); // A6

    // Set volume
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.4);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.4);

    // Repeat alarm pattern
    if (activeAlarms.value.length > 0) {
      alarmTimeoutId = setTimeout(triggerAlarm, 3000); // Repeat every 3 seconds
    }
  } catch (error) {
    console.error('Error playing alarm sound:', error);
  }
};

// Toggle sound on/off
const toggleSound = () => {
  soundEnabled.value = !soundEnabled.value;
  
  // Initialize audio context if it doesn't exist
  if (!audioContext && soundEnabled.value) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (soundEnabled.value && activeAlarms.value.length > 0) {
    triggerAlarm();
  } else if (alarmTimeoutId) {
    clearTimeout(alarmTimeoutId);
  }
};

// Browser notification for alarms
const sendNotification = (medName) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Medication Reminder', {
      body: `Time to take ${medName}!`,
      icon: '/favicon.ico',
      tag: 'medication-reminder'
    });
  }
};

// Request notification permission
const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return false;
};

const isDue = (med) => {
  if (!med.times || med.times.length === 0) return false;
  
  // Check if snoozed
  if (med.snoozeUntil && new Date(med.snoozeUntil) > currentTime.value) {
    return false;
  }

  const now = currentTime.value;
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  return med.times.some(timeStr => {
    const [hourStr, minuteStr] = timeStr.split(':');
    const scheduledHour = parseInt(hourStr, 10);
    const scheduledMinute = parseInt(minuteStr, 10);

    if (med.lastTaken) {
      const lastTakenDate = new Date(med.lastTaken);
      if (lastTakenDate.toDateString() === now.toDateString()) {
        const lastTakenHour = lastTakenDate.getHours();
        const lastTakenMinute = lastTakenDate.getMinutes();
        if (
            (lastTakenHour > scheduledHour) ||
            (lastTakenHour === scheduledHour && lastTakenMinute >= scheduledMinute)
        ) {
          return false;
        }
      }
    }

    return (currentHour > scheduledHour) ||
           (currentHour === scheduledHour && currentMinute >= scheduledMinute);
  });
};

const isOverdue = (med) => {
  // Consider overdue if it's more than 1 hour past scheduled time
  if (!med.times || med.times.length === 0) return false;

  const now = currentTime.value;
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  return med.times.some(timeStr => {
    const [hourStr, minuteStr] = timeStr.split(':');
    const scheduledHour = parseInt(hourStr, 10);
    const scheduledMinute = parseInt(minuteStr, 10);

    // Calculate time difference in hours
    const currentTotalMinutes = currentHour * 60 + currentMinute;
    const scheduledTotalMinutes = scheduledHour * 60 + scheduledMinute;
    const timeDiffHours = (currentTotalMinutes - scheduledTotalMinutes) / 60;

    return timeDiffHours > 1; // More than 1 hour overdue
  });
};

const isAfterLastTaken = (med) => {
  if (!med.lastTaken) return true;
  
  const now = currentTime.value;
  const lastTakenDate = new Date(med.lastTaken);
  
  // Check if last taken was today
  return lastTakenDate.toDateString() !== now.toDateString();
};

const formatNextIntake = (med) => {
  if (!med.times || med.times.length === 0) return 'Not scheduled';

  const now = currentTime.value;

  for (const timeStr of med.times) {
    const [hourStr, minuteStr] = timeStr.split(':');
    const scheduledTime = new Date(now);
    scheduledTime.setHours(parseInt(hourStr, 10), parseInt(minuteStr, 10), 0, 0);

    if (scheduledTime > now) {
      return `Today at ${timeStr}`;
    }
  }

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const firstTimeTomorrow = med.times[0];
  return `Tomorrow at ${firstTimeTomorrow}`;
};

const formatLastTaken = (lastTaken) => {
  const date = new Date(lastTaken);
  return date.toLocaleString();
};

const formatTimeForDisplay = (times) => {
  if (!times || times.length === 0) return 'Not scheduled';
  return times.join(', ');
};

const formatDateTime = (dateTime) => {
  const date = new Date(dateTime);
  return date.toLocaleString();
};

const markAsTaken = (medId) => {
  const medIndex = routine.value.findIndex(m => m.id === medId);
  if (medIndex > -1) {
    const now = new Date();
    routine.value[medIndex].lastTaken = now.toISOString();
    
    // Add to history
    medicationHistory.value.unshift({
      name: routine.value[medIndex].name,
      dosage: routine.value[medIndex].dosage,
      takenAt: now.toISOString()
    });

    // Stop alarm if this was the last due medication
    if (activeAlarms.value.length === 1 && alarmTimeoutId) {
      clearTimeout(alarmTimeoutId);
    }
    
    checkAlarms(); // Refresh alarms
  }
};

const openConfirmationModal = (med) => {
  selectedMedication.value = med;
  showConfirmationModal.value = true;
  confirmationChecked.value = false;
};

const closeConfirmationModal = () => {
  showConfirmationModal.value = false;
  selectedMedication.value = null;
  confirmationChecked.value = false;
};

const confirmAndRecord = async () => {
  if (!confirmationChecked.value || !selectedMedication.value) return;

  try {
    // Request notification permission first time
    if ('Notification' in window && Notification.permission === 'default') {
      await requestNotificationPermission();
    }

    markAsTaken(selectedMedication.value.id);
    
    // Send confirmation notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Medication Confirmed', {
        body: `${selectedMedication.value.name} has been recorded as taken.`,
        icon: '/favicon.ico'
      });
    }

    closeConfirmationModal();
  } catch (error) {
    console.error('Error confirming medication:', error);
    // Still record the medication even if notification fails
    markAsTaken(selectedMedication.value.id);
    closeConfirmationModal();
  }
};

const snoozeAlarm = (medId) => {
  const medIndex = routine.value.findIndex(m => m.id === medId);
  if (medIndex > -1) {
    // Snooze for 5 minutes
    const snoozeUntil = new Date();
    snoozeUntil.setMinutes(snoozeUntil.getMinutes() + 5);
    routine.value[medIndex].snoozeUntil = snoozeUntil.toISOString();
    
    // Stop current alarm if this was the only active alarm
    if (activeAlarms.value.length === 1 && alarmTimeoutId) {
      clearTimeout(alarmTimeoutId);
    }
    
    checkAlarms(); // Refresh alarms
  }
};

const isCurrentTimeInRange = (timeStr) => {
  const [hourStr, minuteStr] = timeStr.split(':');
  const scheduledHour = parseInt(hourStr, 10);
  const scheduledMinute = parseInt(minuteStr, 10);
  
  const now = currentTime.value;
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  
  // Show current time as special if within 15 minutes of scheduled time
  const timeDiff = Math.abs((currentHour * 60 + currentMinute) - (scheduledHour * 60 + scheduledMinute));
  return timeDiff <= 15;
};

// Open medicine details modal
const openMedicineDetails = (med) => {
  const details = medicineDetailsData[med.name];
  if (details) {
    selectedMedicineDetails.value = { ...details, dosage: med.dosage };
  } else {
    // Create default details if not found
    selectedMedicineDetails.value = {
      name: med.name,
      dosage: med.dosage,
      description: 'No detailed description available for this medication.',
      instructions: 'Take as prescribed by your healthcare provider.',
      sideEffects: [],
      warnings: ['Consult your doctor for specific warnings.'],
      storage: 'Store at room temperature away from moisture and heat.',
      missedDose: 'Take as soon as you remember. If it is almost time for your next dose, skip the missed dose.',
      interactions: [],
      additionalInfo: 'Contact your healthcare provider for more information.',
    };
  }
  showDetailsModal.value = true;
};

// Close medicine details modal
const closeDetailsModal = () => {
  showDetailsModal.value = false;
  selectedMedicineDetails.value = null;
};
</script>
