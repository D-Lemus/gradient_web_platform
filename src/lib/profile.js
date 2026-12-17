import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// The logged-in user's row in public.profiles (row-level security returns only theirs).
export function useProfile(userId) {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    if (!userId) return
    supabase
      .from('profiles')
      .select('nombre, role')
      .eq('id', userId)
      .single()
      .then(({ data }) => setProfile(data))
  }, [userId])

  return profile
}

export async function signOut() {
  await supabase.auth.signOut()
  window.location.assign('/landing.html')
}
