# Supabase Database Setup Guide for Real-Time Sync

This guide explains how to set up Supabase to enable real-time data synchronization across all devices for your medical supplement tracking application.

## Why Supabase?

- **Real-time sync**: Changes on one device appear instantly on all other devices
- **Persistence**: Data survives browser refresh and device restarts
- **Multi-user support**: Multiple staff members can work on the same data
- **Free tier**: Generous free tier sufficient for most small-to-medium applications
- **PostgreSQL**: Robust, enterprise-grade database

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" or "Sign In"
3. Create a new project with your GitHub account or email
4. Note your project URL and API keys (see Step 2)

## Step 2: Get Your API Credentials

1. In your Supabase dashboard, go to **Settings** (gear icon) > **API**
2. Copy the following values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon public key**: Starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Important**: Never commit `.env` to version control!

## Step 4: Create Database Tables

Open the **SQL Editor** in your Supabase dashboard and run the following SQL:

```sql
-- Create patients table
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

-- Create medication_schedules table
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

-- Enable Row Level Security (optional - for production)
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE medication_schedules ENABLE ROW LEVEL SECURITY;

-- Create policies (adjust as needed for your security requirements)
-- For now, we'll allow all operations for development
CREATE POLICY "Enable all access for authenticated users" ON patients
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Enable all access for authenticated users" ON medication_schedules
  FOR ALL USING (auth.role() = 'authenticated');
```

## Step 5: Enable Real-Time for Tables

Real-time subscriptions need to be enabled for the tables you want to sync:

```sql
-- Enable real-time for medication_schedules table
ALTER PUBLICATION supabase_realtime ADD TABLE medication_schedules;

-- Also enable for patients if you want patient changes to sync
ALTER PUBLICATION supabase_realtime ADD TABLE patients;
```

**Note**: You only need to run this SQL once. After running it, all connected devices will automatically receive updates when data changes.

## Step 6: Install Dependencies

```bash
npm install
```

This installs the Supabase JavaScript client that enables real-time connections.

## Step 7: Test the Connection

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open the app in two different browsers (or use incognito mode)

3. Make a change in one browser (e.g., add a patient, mark medication as taken)

4. Observe the change appear instantly in the other browser

## How Real-Time Sync Works

### Architecture Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Device A      │     │   Device B      │     │   Device C      │
│   (Doctor)      │     │   (Nurse)       │     │   (Kiosk)       │
└────────┬────────┘     └────────┬────────┘     └────────┬────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                                 ▼
                    ┌────────────────────────┐
                    │   Supabase Backend     │
                    │                        │
                    │  ┌──────────────────┐  │
                    │  │ PostgreSQL DB    │  │
                    │  └──────────────────┘  │
                    │                        │
                    │  ┌──────────────────┐  │
                    │  │ Realtime Server  │  │
                    │  │ (WebSocket)      │  │
                    │  └──────────────────┘  │
                    └────────────────────────┘
```

### Sync Flow

1. **Device A** makes a change (e.g., marks medication as taken)
2. Change is sent to **Supabase** via API call
3. **Supabase** saves to PostgreSQL database
4. **Supabase** broadcasts the change via WebSocket to all connected devices
5. **Device B** and **Device C** receive the update automatically
6. Vue components re-render with new data

### Subscriptions Active in Your App

Your app automatically subscribes to:

- `patients-changes`: All patient record changes
- `medications-{patientId}`: Medication changes for each selected patient
- `all-medications`: Global medication changes (for admin views)

## Troubleshooting

### "Connection refused" or timeout errors

- Check your Supabase URL and API key in `.env`
- Ensure your project is active in Supabase dashboard

### Changes not syncing

1. Verify real-time is enabled:
   ```sql
   SELECT * FROM pg_publication_tables;
   ```

2. Check browser console for subscription errors
3. Ensure all devices have active internet connection

### Data not persisting after refresh

- Supabase should persist data in the cloud
- If using local storage fallback, check if Supabase connection failed

### Duplicate data appearing

- This usually happens if `initializeSupabaseSync()` is called multiple times
- Ensure it's only called once at app startup

## Moving to Production

For a production deployment:

1. **Enable Authentication**: Set up Supabase Auth to require login
2. **RLS Policies**: Refine Row Level Security policies for better security
3. **Environment Variables**: Set production values in Vercel environment
4. **Backup**: Enable automated backups in Supabase settings
5. **Monitoring**: Set up alerts for database usage

## Environment Variables in Vercel

When deploying to Vercel:

1. Go to your Vercel project dashboard
2. Navigate to **Settings** > **Environment Variables**
3. Add:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
4. Redeploy your application

## Cost Considerations

Supabase Free Tier includes:
- 500MB Database storage
- 2GB Bandwidth/month
- 1M Edge Function invocations
- Unlimited API requests

For most small medical practices, this is sufficient. Monitor usage in Supabase dashboard.

## Support

- Supabase Documentation: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- Vue.js Documentation: https://vuejs.org


