import { ref, computed, onUnmounted } from 'vue'
import { supabase } from '../lib/supabase.js'

// Centralized patient data store (with Supabase sync)
const patients = ref([])
const medicationSchedule = ref({})
const selectedPatientId = ref('')
const isLoading = ref(false)
const error = ref(null)

// Store all realtime subscriptions
const subscriptions = new Set()

// ==================== SUPABASE REAL-TIME FUNCTIONS ====================

/**
 * Subscribe to patient data changes across all devices
 * This enables real-time sync - when data changes on one device,
 * all other connected devices will receive updates automatically
 */
export const subscribeToPatients = (callback) => {
  const channel = supabase
    .channel('patients-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'patients'
      },
      (payload) => {
        console.log('Patient change received:', payload)
        if (callback) callback(payload)
        // Refresh local data
        fetchPatients()
      }
    )
    .subscribe((status) => {
      console.log('Patients subscription status:', status)
    })
  
  subscriptions.add(channel)
  return () => {
    supabase.removeChannel(channel)
    subscriptions.delete(channel)
  }
}

/**
 * Subscribe to medication schedule changes for a specific patient
 * This ensures medication updates sync across all devices in real-time
 */
export const subscribeToMedicationSchedule = (patientId, callback) => {
  if (!patientId) return () => {}
  
  const channel = supabase
    .channel(`medications-${patientId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'medication_schedules',
        filter: `patient_id=eq.${patientId}`
      },
      (payload) => {
        console.log('Medication change received:', payload)
        if (callback) callback(payload)
        // Refresh medication data
        fetchMedicationSchedule(patientId)
      }
    )
    .subscribe((status) => {
      console.log(`Medication subscription for ${patientId}:`, status)
    })
  
  subscriptions.add(channel)
  return () => {
    supabase.removeChannel(channel)
    subscriptions.delete(channel)
  }
}

/**
 * Subscribe to ALL medication changes (for admin/global view)
 */
export const subscribeToAllMedications = (callback) => {
  const channel = supabase
    .channel('all-medications')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'medication_schedules'
      },
      (payload) => {
        console.log('All medications change received:', payload)
        if (callback) callback(payload)
      }
    )
    .subscribe((status) => {
      console.log('All medications subscription status:', status)
    })
  
  subscriptions.add(channel)
  return () => {
    supabase.removeChannel(channel)
    subscriptions.delete(channel)
  }
}

// ==================== DATA FETCHING FUNCTIONS ====================

/**
 * Fetch all patients from Supabase
 */
export const fetchPatients = async () => {
  isLoading.value = true
  error.value = null
  
  try {
    const { data, error: supabaseError } = await supabase
      .from('patients')
      .select('*')
      .order('id')
    
    if (supabaseError) throw supabaseError
    
    patients.value = data || []
    console.log('Patients loaded from Supabase:', patients.value.length)
    return patients.value
  } catch (err) {
    console.error('Error fetching patients:', err)
    error.value = err.message
    return []
  } finally {
    isLoading.value = false
  }
}

/**
 * Fetch medication schedule for a specific patient
 */
export const fetchMedicationSchedule = async (patientId) => {
  if (!patientId) return []
  
  try {
    const { data, error: supabaseError } = await supabase
      .from('medication_schedules')
      .select('*')
      .eq('patient_id', patientId)
      .order('id')
    
    if (supabaseError) throw supabaseError
    
    // Convert array to object with id as key for compatibility
    medicationSchedule.value[patientId] = data || []
    console.log(`Medications loaded for ${patientId}:`, data?.length)
    return data || []
  } catch (err) {
    console.error('Error fetching medications:', err)
    error.value = err.message
    return medicationSchedule.value[patientId] || []
  }
}

/**
 * Initialize Supabase sync - call this when app starts
 */
export const initializeSupabaseSync = async () => {
  console.log('Initializing Supabase real-time sync...')
  
  // Enable realtime for medication_schedules table (run this once in Supabase SQL editor)
  // ALTER PUBLICATION supabase_realtime ADD TABLE medication_schedules;
  
  // Subscribe to all patients changes
  subscribeToPatients()
  
  // Fetch initial data
  await fetchPatients()
  
  console.log('Supabase sync initialized successfully')
}

/**
 * Cleanup all Supabase subscriptions
 */
export const cleanupSupabaseSync = () => {
  subscriptions.forEach(channel => {
    supabase.removeChannel(channel)
  })
  subscriptions.clear()
  console.log('Supabase subscriptions cleaned up')
}

// ==================== CRUD OPERATIONS ====================

/**
 * Add a new patient
 */
export const addPatient = async (patient) => {
  try {
    const { data, error: supabaseError } = await supabase
      .from('patients')
      .insert([{
        ...patient,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single()
    
    if (supabaseError) throw supabaseError
    
    // Update local state
    patients.value.push(data)
    return data
  } catch (err) {
    console.error('Error adding patient:', err)
    error.value = err.message
    throw err
  }
}

/**
 * Update an existing patient
 */
export const updatePatient = async (id, updates) => {
  try {
    const { data, error: supabaseError } = await supabase
      .from('patients')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()
    
    if (supabaseError) throw supabaseError
    
    // Update local state
    const index = patients.value.findIndex(p => p.id === id)
    if (index !== -1) {
      patients.value[index] = data
    }
    
    return data
  } catch (err) {
    console.error('Error updating patient:', err)
    error.value = err.message
    throw err
  }
}

/**
 * Delete a patient
 */
export const deletePatient = async (id) => {
  try {
    const { error: supabaseError } = await supabase
      .from('patients')
      .delete()
      .eq('id', id)
    
    if (supabaseError) throw supabaseError
    
    // Update local state
    const index = patients.value.findIndex(p => p.id === id)
    if (index !== -1) {
      patients.value.splice(index, 1)
    }
    
    // Also delete medications
    delete medicationSchedule.value[id]
    
    return true
  } catch (err) {
    console.error('Error deleting patient:', err)
    error.value = err.message
    throw err
  }
}

/**
 * Add a medication for a patient
 */
export const addMedication = async (patientId, medication) => {
  try {
    const { data, error: supabaseError } = await supabase
      .from('medication_schedules')
      .insert([{
        patient_id: patientId,
        name: medication.name,
        dosage: medication.dosage,
        frequency: medication.frequency,
        times: medication.times,
        instructions: medication.instructions || null,
        days: medication.days,
        taken_times: medication.takenTimes || {},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single()
    
    if (supabaseError) throw supabaseError
    
    // Update local state
    if (!medicationSchedule.value[patientId]) {
      medicationSchedule.value[patientId] = []
    }
    medicationSchedule.value[patientId].push(data)
    
    console.log(`Medication added for ${patientId}:`, data.id)
    return data
  } catch (err) {
    console.error('Error adding medication:', err)
    error.value = err.message
    throw err
  }
}

/**
 * Update a medication
 */
export const updateMedication = async (patientId, medicationId, updates) => {
  try {
    const { data, error: supabaseError } = await supabase
      .from('medication_schedules')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', medicationId)
      .select()
      .single()
    
    if (supabaseError) throw supabaseError
    
    // Update local state
    const meds = medicationSchedule.value[patientId]
    if (meds) {
      const index = meds.findIndex(m => m.id === medicationId)
      if (index !== -1) {
        meds[index] = data
      }
    }
    
    return data
  } catch (err) {
    console.error('Error updating medication:', err)
    error.value = err.message
    throw err
  }
}

/**
 * Update medication taken times (for marking as taken/skipped)
 */
export const updateMedicationTakenTimes = async (patientId, medicationId, dateTimeKey, takenRecord) => {
  try {
    // Get current medication
    const meds = medicationSchedule.value[patientId]
    const med = meds?.find(m => m.id === medicationId)
    if (!med) throw new Error('Medication not found')
    
    // Update taken_times
    const takenTimes = { ...med.taken_times, [dateTimeKey]: takenRecord }
    
    // Update in Supabase
    const { data, error: supabaseError } = await supabase
      .from('medication_schedules')
      .update({
        taken_times: takenTimes,
        updated_at: new Date().toISOString()
      })
      .eq('id', medicationId)
      .select()
      .single()
    
    if (supabaseError) throw supabaseError
    
    // Update local state
    const index = meds.findIndex(m => m.id === medicationId)
    if (index !== -1) {
      meds[index] = data
    }
    
    return data
  } catch (err) {
    console.error('Error updating medication taken times:', err)
    error.value = err.message
    throw err
  }
}

/**
 * Delete a medication
 */
export const deleteMedication = async (patientId, medicationId) => {
  try {
    const { error: supabaseError } = await supabase
      .from('medication_schedules')
      .delete()
      .eq('id', medicationId)
    
    if (supabaseError) throw supabaseError
    
    // Update local state
    const meds = medicationSchedule.value[patientId]
    if (meds) {
      const index = meds.findIndex(m => m.id === medicationId)
      if (index !== -1) {
        meds.splice(index, 1)
      }
    }
    
    return true
  } catch (err) {
    console.error('Error deleting medication:', err)
    error.value = err.message
    throw err
  }
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Set the currently selected patient and subscribe to their medications
 */
export const setSelectedPatient = async (id) => {
  selectedPatientId.value = id
  
  // Subscribe to this patient's medications
  subscribeToMedicationSchedule(id)
  
  // Fetch their medications
  await fetchMedicationSchedule(id)
}

/**
 * Get a patient by ID
 */
export const getPatientById = (id) => {
  return patients.value.find(p => p.id === id) || null
}

/**
 * Get medications for a patient
 */
export const getPatientMedications = (patientId) => {
  return medicationSchedule.value[patientId] || []
}

// ==================== DEFAULT EXPORT ====================

export function usePatients() {
  // Computed properties
  const patientsList = computed(() => {
    return patients.value.map(p => ({
      id: p.id,
      name: p.name,
      age: p.age,
      condition: p.condition,
      priority: p.priority,
      status: p.status,
      lastVisit: p.last_visit
    }))
  })

  const selectedPatient = computed(() => {
    return patients.value.find(p => p.id === selectedPatientId.value) || null
  })

  // Lifecycle - cleanup on unmount
  onUnmounted(() => {
    cleanupSupabaseSync()
  })

  return {
    // Data refs
    patients,
    patientsList,
    selectedPatientId,
    selectedPatient,
    medicationSchedule,
    isLoading,
    error,
    
    // Functions
    fetchPatients,
    fetchMedicationSchedule,
    initializeSupabaseSync,
    cleanupSupabaseSync,
    subscribeToPatients,
    subscribeToMedicationSchedule,
    subscribeToAllMedications,
    setSelectedPatient,
    getPatientById,
    getPatientMedications,
    addPatient,
    updatePatient,
    deletePatient,
    addMedication,
    updateMedication,
    updateMedicationTakenTimes,
    deleteMedication
  }
}

export default usePatients

