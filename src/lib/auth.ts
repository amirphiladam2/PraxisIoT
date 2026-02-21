import { supabase } from './supabase'

export const signUpUser = async (email:string, password:string) => {
  return await supabase.auth.signUp({ email, password })
}

export const signInUser = async (email:string, password:string) => {
  return await supabase.auth.signInWithPassword({ email, password })
}

export const signOutUser = async () => {
  return await supabase.auth.signOut()
}
