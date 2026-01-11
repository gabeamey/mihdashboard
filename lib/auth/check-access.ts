import { createServiceClient } from '@/lib/supabase/server'

/**
 * Check if a user's email is in the allowed_users table
 * This runs server-side only and uses the service role key
 */
export async function isEmailAllowed(email: string): Promise<boolean> {
  const supabase = createServiceClient()

  const { data, error } = await supabase
    .from('allowed_users')
    .select('email')
    .eq('email', email.toLowerCase())
    .single()

  if (error) {
    console.error('Error checking allowed users:', error)
    return false
  }

  return !!data
}
