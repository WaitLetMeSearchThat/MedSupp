import { createClient } from '@supabase/supabase-js'

// Replace these with your actual Supabase project credentials
// Get these from: Settings > API > Project URL and anon key
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database schema for reference
export const DB_SCHEMA = `
-- Patients table
CREATE TABLE IF NOT EXISTS patients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER,
  condition TEXT,
  gender TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  insurance TEXT,
  insurance_id TEXT,
  emergency_contact TEXT,
  blood_type TEXT,
  allergies TEXT[],
  last_visit DATE,
  next_appointment DATE,
  priority TEXT,
  status TEXT,
  vitals JSONB,
  medical_history JSONB,
  medications JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Medication schedules table
CREATE TABLE IF NOT EXISTS medication_schedules (
  id SERIAL PRIMARY KEY,
  patient_id TEXT REFERENCES patients(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  frequency TEXT NOT NULL,
  times TEXT[] NOT NULL,
  instructions TEXT,
  days TEXT[] NOT NULL,
  taken_times JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE medication_schedules ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (adjust as needed for your security requirements)
CREATE POLICY "Enable all access for authenticated users" ON patients
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Enable all access for authenticated users" ON medication_schedules
  FOR ALL USING (auth.role() = 'authenticated');

-- Enable Realtime for medication_schedules
ALTER PUBLICATION supabase_realtime ADD TABLE medication_schedules;
`

export default supabase

