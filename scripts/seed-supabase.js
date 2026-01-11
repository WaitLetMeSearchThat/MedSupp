/**
 * Seed Script for Supabase Database
 * 
 * Run this script to populate your Supabase database with initial sample data.
 * 
 * Usage:
 * 1. First, set up your Supabase project and get credentials
 * 2. Update .env with your credentials
 * 3. Run: node scripts/seed-supabase.js
 * 
 * Note: This script requires the Supabase JS SDK
 */

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env' })

// Initialize Supabase client
const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project-id')) {
  console.error('❌ Error: Please configure your Supabase credentials in .env file first!')
  console.log('   1. Create a project at https://supabase.com')
  console.log('   2. Copy your project URL and anon key from Settings > API')
  console.log('   3. Update the .env file with your credentials')
  console.log('   4. Run this script again')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

// Sample patients data (matching your existing usePatients.js)
const samplePatients = [
  {
    id: 'P001',
    name: 'Jenifer Canete',
    age: 45,
    condition: 'Eclampsia, PRES, Ceasarean Section',
    gender: 'Female',
    phone: '09949351944',
    email: 'msjenifer.canete@gmail.com',
    address: 'Brgy Calampisan, Mun. Calatrava',
    insurance: 'x',
    insurance_id: 'x',
    emergency_contact: 'Feleciano L. Santiago Jr. - 09949351944',
    blood_type: 'AB+',
    allergies: ['N/A'],
    last_visit: '2024-01-15',
    next_appointment: '2024-02-15',
    priority: 'Moderate',
    status: 'Active',
    vitals: {
      bloodPressure: '140/90',
      heartRate: 78,
      temperature: 98.6,
      weight: 185,
      height: "5'10\""
    },
    medicalHistory: [
      { date: '2024-01-15', diagnosis: 'Hypertension Stage 2', treatment: 'Lisinopril 10mg' },
      { date: '2023-06-20', diagnosis: 'High Cholesterol', treatment: 'Atorvastatin 20mg' }
    ]
  },
  {
    id: 'P002',
    name: 'Emma Wilson',
    age: 32,
    condition: 'Diabetes Type 2',
    gender: 'Female',
    phone: '555-0201',
    email: 'emma.wilson@email.com',
    address: '456 Oak Ave, Springfield, IL 62702',
    insurance: 'Aetna',
    insurance_id: 'AET789012',
    emergency_contact: 'James Wilson (Husband) - 555-0202',
    blood_type: 'O-',
    allergies: ['Latex'],
    last_visit: '2024-01-10',
    next_appointment: '2024-02-10',
    priority: 'Medium',
    status: 'Active',
    vitals: {
      bloodPressure: '120/80',
      heartRate: 72,
      temperature: 98.4,
      weight: 145,
      height: "5'5\""
    },
    medicalHistory: [
      { date: '2024-01-10', diagnosis: 'Diabetes Type 2', treatment: 'Metformin 500mg' },
      { date: '2023-03-15', diagnosis: 'Obesity', treatment: 'Diet and Exercise plan' }
    ]
  },
  {
    id: 'P003',
    name: 'Robert Brown',
    age: 58,
    condition: 'Asthma',
    gender: 'Male',
    phone: '555-0301',
    email: 'robert.brown@email.com',
    address: '789 Pine Rd, Springfield, IL 62703',
    insurance: 'United Healthcare',
    insurance_id: 'UHC345678',
    emergency_contact: 'Linda Brown (Wife) - 555-0302',
    blood_type: 'B+',
    allergies: ['Dust mites', 'Pollen', 'Pet dander'],
    last_visit: '2024-01-08',
    next_appointment: '2024-02-08',
    priority: 'Medium',
    status: 'Active',
    vitals: {
      bloodPressure: '125/82',
      heartRate: 76,
      temperature: 98.5,
      weight: 190,
      height: "5'11\""
    },
    medicalHistory: [
      { date: '2024-01-08', diagnosis: 'Moderate Asthma', treatment: 'Albuterol inhaler PRN' },
      { date: '2022-11-20', diagnosis: 'COPD', treatment: 'Fluticasone inhaler' }
    ]
  },
  {
    id: 'P004',
    name: 'Sarah Johnson',
    age: 29,
    condition: 'Migraine',
    gender: 'Female',
    phone: '555-0401',
    email: 'sarah.johnson@email.com',
    address: '321 Elm St, Springfield, IL 62704',
    insurance: 'Cigna',
    insurance_id: 'CIG901234',
    emergency_contact: 'Tom Johnson (Brother) - 555-0402',
    blood_type: 'AB+',
    allergies: [],
    last_visit: '2024-01-05',
    next_appointment: '2024-02-05',
    priority: 'Low',
    status: 'Active',
    vitals: {
      bloodPressure: '118/75',
      heartRate: 68,
      temperature: 98.6,
      weight: 130,
      height: "5'7\""
    },
    medicalHistory: [
      { date: '2024-01-05', diagnosis: 'Chronic Migraine', treatment: 'Sumatriptan 50mg PRN' },
      { date: '2023-08-12', diagnosis: 'Anxiety', treatment: 'Lorazepam 0.5mg PRN' }
    ]
  },
  {
    id: 'P005',
    name: 'Michael Davis',
    age: 67,
    condition: 'Arthritis',
    gender: 'Male',
    phone: '555-0501',
    email: 'michael.davis@email.com',
    address: '654 Maple Dr, Springfield, IL 62705',
    insurance: 'Medicare',
    insurance_id: 'MCR567890',
    emergency_contact: 'Susan Davis (Wife) - 555-0502',
    blood_type: 'A-',
    allergies: ['Aspirin', 'Ibuprofen'],
    last_visit: '2024-01-12',
    next_appointment: '2024-02-12',
    priority: 'High',
    status: 'Active',
    vitals: {
      bloodPressure: '135/88',
      heartRate: 74,
      temperature: 98.2,
      weight: 175,
      height: "5'9\""
    },
    medicalHistory: [
      { date: '2024-01-12', diagnosis: 'Rheumatoid Arthritis', treatment: 'Methotrexate 15mg weekly' },
      { date: '2023-02-28', diagnosis: 'Osteoporosis', treatment: 'Calcium + Vitamin D' },
      { date: '2022-06-15', diagnosis: 'Hypertension', treatment: 'Lisinopril 5mg' }
    ]
  }
]

// Sample medications data
const sampleMedications = [
  // P001 medications
  {
    patient_id: 'P001',
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    times: ['08:00'],
    instructions: 'Take with food',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    taken_times: {}
  },
  {
    patient_id: 'P001',
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    times: ['08:00', '20:00'],
    instructions: 'Take after meals',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    taken_times: {}
  },
  {
    patient_id: 'P001',
    name: 'Vitamin D',
    dosage: '1000 IU',
    frequency: 'Once daily',
    times: ['09:00'],
    instructions: 'Take in the morning',
    days: ['Mon', 'Wed', 'Fri'],
    taken_times: {}
  },
  // P002 medications
  {
    patient_id: 'P002',
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    times: ['08:00', '18:00'],
    instructions: 'Take with meals',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    taken_times: {}
  },
  // P003 medications
  {
    patient_id: 'P003',
    name: 'Albuterol',
    dosage: '90mcg',
    frequency: 'As needed',
    times: ['07:00', '12:00', '18:00'],
    instructions: 'Use inhaler as needed for breathing',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    taken_times: {}
  },
  {
    patient_id: 'P003',
    name: 'Fluticasone',
    dosage: '110mcg',
    frequency: 'Once daily',
    times: ['08:00'],
    instructions: 'Inhale once daily',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    taken_times: {}
  }
]

async function seedDatabase() {
  console.log('🌱 Starting database seeding...\n')

  try {
    // Seed patients
    console.log('📋 Inserting sample patients...')
    const { data: patientsData, error: patientsError } = await supabase
      .from('patients')
      .upsert(samplePatients, { onConflict: 'id' })
      .select()

    if (patientsError) {
      throw patientsError
    }

    console.log(`✅ Successfully inserted/updated ${patientsData.length} patients\n`)

    // Seed medications
    console.log('💊 Inserting sample medications...')
    const { data: medsData, error: medsError } = await supabase
      .from('medication_schedules')
      .upsert(sampleMedications, { onConflict: 'id' })
      .select()

    if (medsError) {
      throw medsError
    }

    console.log(`✅ Successfully inserted/updated ${medsData.length} medications\n`)

    // Verify data
    console.log('🔍 Verifying data...')
    const { count: patientCount } = await supabase
      .from('patients')
      .select('*', { count: 'exact', head: true })

    const { count: medsCount } = await supabase
      .from('medication_schedules')
      .select('*', { count: 'exact', head: true })

    console.log(`✅ Database verification complete!`)
    console.log(`   - Patients: ${patientCount}`)
    console.log(`   - Medications: ${medsCount}\n`)

    console.log('🎉 Seeding completed successfully!')
    console.log('\n📝 Next steps:')
    console.log('   1. Enable real-time for medication_schedules table')
    console.log('   2. Start your app with: npm run dev')
    console.log('   3. Test real-time sync across multiple devices')

  } catch (error) {
    console.error('❌ Error seeding database:', error.message)
    console.error('\n📋 Common issues:')
    console.error('   - Supabase tables not created yet (run SQL from SUPABASE_SETUP.md)')
    console.error('   - Real-time not enabled for tables')
    console.error('   - Invalid credentials in .env file')
    process.exit(1)
  }
}

// Run seeder
seedDatabase()


