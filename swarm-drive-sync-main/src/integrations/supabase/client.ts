import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://bsmmpbkvdvwvtuzvzatx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzbW1wYmt2ZHZ3dnR1enZ6YXR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2ODgxNTEsImV4cCI6MjA4MzI2NDE1MX0.b2e6wru6f57ewWS2iSiWf_L5GtcXRczYIIbCfQND6-8';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});
