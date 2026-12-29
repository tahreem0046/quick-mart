import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// Create a mock client if no real credentials are provided
const createMockClient = () => ({
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signUp: () => Promise.resolve({ error: null }),
    signInWithPassword: () => Promise.resolve({ error: null }),
    signOut: () => Promise.resolve({ error: null }),
  },
  from: () => ({
    select: () => ({ error: new Error('Supabase not configured') }),
    insert: () => ({ error: new Error('Supabase not configured') }),
    update: () => ({ error: new Error('Supabase not configured') }),
    delete: () => ({ error: new Error('Supabase not configured') }),
  }),
});

export const supabase = supabaseUrl.includes('placeholder') 
  ? createMockClient() as any
  : createClient(supabaseUrl, supabaseAnonKey);