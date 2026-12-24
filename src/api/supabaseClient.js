import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = atob('aHR0cHM6Ly9oZHd2YXVla2lhbXV0eW9uenpidC5zdXBhYmFzZS5jbw==');
const SUPABASE_KEY = 'sb_publishable_BkZ_WPmEuCDB6umkPp0A_g_R-4LiOXi';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
