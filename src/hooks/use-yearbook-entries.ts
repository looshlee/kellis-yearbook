import { useCallback, useEffect, useMemo, useState } from "react"
import { YearbookEntry } from "@/lib/types"
import { useKV } from "@/hooks/use-kv"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"

const TABLE = "entries"

/** Shape of a row in the Supabase `entries` table (snake_case). */
type EntryRow = {
  id: string
  name: string
  nickname: string | null
  message: string
  superlative: string | null
  quote: string | null
  photo: string | null
  theme_color: string
  github_username: string
  created_ms: number
}

function rowFromEntry(e: YearbookEntry): EntryRow {
  return {
    id: e.id,
    name: e.name,
    nickname: e.nickname ?? null,
    message: e.message,
    superlative: e.superlative ?? null,
    quote: e.quote ?? null,
    photo: e.photo,
    theme_color: e.themeColor,
    github_username: e.githubUsername,
    created_ms: e.timestamp,
  }
}

function entryFromRow(r: EntryRow): YearbookEntry {
  return {
    id: r.id,
    name: r.name,
    nickname: r.nickname ?? undefined,
    message: r.message,
    superlative: r.superlative ?? undefined,
    quote: r.quote ?? undefined,
    photo: r.photo ?? null,
    themeColor: r.theme_color,
    timestamp: Number(r.created_ms),
    githubUsername: r.github_username,
  }
}

function sortByTime(list: YearbookEntry[]): YearbookEntry[] {
  return [...list].sort((a, b) => a.timestamp - b.timestamp)
}

function upsertById(list: YearbookEntry[], entry: YearbookEntry): YearbookEntry[] {
  const exists = list.some((e) => e.id === entry.id)
  const next = exists
    ? list.map((e) => (e.id === entry.id ? entry : e))
    : [...list, entry]
  return sortByTime(next)
}

export interface UseYearbookEntriesResult {
  entries: YearbookEntry[]
  addEntry: (entry: YearbookEntry) => Promise<void>
  updateEntry: (entry: YearbookEntry) => Promise<void>
  deleteEntry: (id: string) => Promise<void>
  loading: boolean
  /** True when backed by Supabase (shared), false when using localStorage. */
  isRemote: boolean
}

/**
 * Single source of truth for yearbook entries.
 *
 * - When Supabase is configured: entries are shared across all visitors, with
 *   an initial fetch plus a realtime subscription so new signatures appear live.
 * - Otherwise: entries fall back to per-device localStorage (the same behavior
 *   as before), so local dev and un-configured deploys keep working.
 */
export function useYearbookEntries(): UseYearbookEntriesResult {
  // Local (per-device) fallback store. Always called so hook order stays stable.
  const [localEntries, setLocalEntries] = useKV<YearbookEntry[]>("yearbook-entries", [])

  const [remoteEntries, setRemoteEntries] = useState<YearbookEntry[]>([])
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured)

  // Initial fetch + realtime subscription (remote mode only).
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return

    let cancelled = false

    void (async () => {
      const { data, error } = await supabase
        .from(TABLE)
        .select("*")
        .order("created_ms", { ascending: true })
      if (!cancelled && !error && data) {
        setRemoteEntries(sortByTime((data as EntryRow[]).map(entryFromRow)))
      }
      if (!cancelled) setLoading(false)
    })()

    const channel = supabase
      .channel("entries-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: TABLE },
        (payload) => {
          if (cancelled) return
          if (payload.eventType === "DELETE") {
            const oldId = (payload.old as { id?: string })?.id
            if (oldId) setRemoteEntries((cur) => cur.filter((e) => e.id !== oldId))
          } else {
            setRemoteEntries((cur) => upsertById(cur, entryFromRow(payload.new as EntryRow)))
          }
        }
      )
      .subscribe()

    return () => {
      cancelled = true
      void supabase.removeChannel(channel)
    }
  }, [])

  const addEntry = useCallback(
    async (entry: YearbookEntry) => {
      if (!isSupabaseConfigured || !supabase) {
        setLocalEntries((cur) => sortByTime([...(cur || []), entry]))
        return
      }
      const { error } = await supabase.from(TABLE).insert(rowFromEntry(entry))
      if (error) throw error
      setRemoteEntries((cur) => upsertById(cur, entry))
    },
    [setLocalEntries]
  )

  const updateEntry = useCallback(
    async (entry: YearbookEntry) => {
      if (!isSupabaseConfigured || !supabase) {
        setLocalEntries((cur) => (cur || []).map((e) => (e.id === entry.id ? entry : e)))
        return
      }
      const { error } = await supabase.from(TABLE).update(rowFromEntry(entry)).eq("id", entry.id)
      if (error) throw error
      setRemoteEntries((cur) => upsertById(cur, entry))
    },
    [setLocalEntries]
  )

  const deleteEntry = useCallback(
    async (id: string) => {
      if (!isSupabaseConfigured || !supabase) {
        setLocalEntries((cur) => (cur || []).filter((e) => e.id !== id))
        return
      }
      const { error } = await supabase.from(TABLE).delete().eq("id", id)
      if (error) throw error
      setRemoteEntries((cur) => cur.filter((e) => e.id !== id))
    },
    [setLocalEntries]
  )

  const entries = useMemo(
    () => (isSupabaseConfigured ? remoteEntries : sortByTime(localEntries || [])),
    [remoteEntries, localEntries]
  )

  return {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
    loading,
    isRemote: isSupabaseConfigured,
  }
}
