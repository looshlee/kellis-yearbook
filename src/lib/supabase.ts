import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/**
 * True when both Supabase env vars are present at build time. When false, the
 * app transparently falls back to per-device localStorage storage.
 *
 * The anon key is a *publishable* key: it is designed to ship in the client
 * bundle. Data access is governed by Row Level Security policies in the
 * database, not by keeping this key hidden.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null
