import { ref, onMounted } from 'vue'
import { 
  initializeSupabaseSync, 
  cleanupSupabaseSync,
  fetchPatients,
  subscribeToAllMedications
} from '../composables/usePatients.js'

// Global loading state
const isInitialized = ref(false)
const initializationError = ref(null)

/**
 * Initialize Supabase real-time sync for the entire application
 * Call this once in your main App.vue or main.js
 */
export const initializeApp = async () => {
  if (isInitialized.value) {
    console.log('Supabase already initialized')
    return { success: true }
  }

  try {
    console.log('Starting Supabase initialization...')
    
    // Initialize real-time sync
    await initializeSupabaseSync()
    
    // Subscribe to all medication changes (for global views)
    subscribeToAllMedications()
    
    isInitialized.value = true
    console.log('App initialized with Supabase real-time sync')
    
    return { success: true }
  } catch (err) {
    console.error('Failed to initialize Supabase:', err)
    initializationError.value = err.message
    
    // Fallback: load initial data anyway
    await fetchPatients()
    isInitialized.value = true
    
    return { success: false, error: err.message }
  }
}

/**
 * Cleanup Supabase connections
 * Call this when app is being destroyed
 */
export const cleanupApp = () => {
  cleanupSupabaseSync()
  isInitialized.value = false
}

/**
 * Composable for using Supabase sync in components
 */
export function useSupabaseSync() {
  return {
    isInitialized,
    initializationError,
    initializeApp,
    cleanupApp
  }
}

export default useSupabaseSync


