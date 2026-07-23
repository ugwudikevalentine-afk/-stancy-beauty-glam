import { createClient } from "@supabase/supabase-js"

/**
 * Admin Supabase Client (Service Role)
 * Used ONLY in Server Actions for write operations
 */
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
)