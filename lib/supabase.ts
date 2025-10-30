import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://jsaqcukvbczoqialcczx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpzYXFjdWt2YmN6b3FpYWxjY3p4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5MTMyMjIsImV4cCI6MjA3MzQ4OTIyMn0.h_pFyNHuc_oeNJ-jHdMbWHQsBRuaWNavjq4Vq2_L8uA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export interface PulseConnectUser {
  id: string;
  nickname: string;
  company_name?: string;
  created_at: string;
  last_active: string;
}
