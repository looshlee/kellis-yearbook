import { useCallback, useEffect, useState } from "react"

/**
 * Drop-in replacement for the GitHub Spark `useKV` hook, backed by the
 * browser's `localStorage`.
 *
 * IMPORTANT: On GitHub Pages there is no server, so storage is per-browser /
 * per-device. Values are NOT shared between visitors and are lost if the user
 * clears their browser data. Swap this hook out for a backend (Supabase,
 * Firebase, etc.) if shared, multi-user persistence is needed.
 *
 * API matches Spark:
 *   const [value, setValue, deleteValue] = useKV(key, defaultValue)
 * where `setValue` accepts either a new value or an updater function.
 */
export function useKV<T>(
  key: string,
  defaultValue: T
): [T, (newValue: T | ((oldValue: T) => T)) => void, () => void] {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return defaultValue
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? (JSON.parse(stored) as T) : defaultValue
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore write failures (e.g. quota exceeded or private browsing mode).
    }
  }, [key, value])

  const set = useCallback((newValue: T | ((oldValue: T) => T)) => {
    setValue((prev) =>
      typeof newValue === "function"
        ? (newValue as (oldValue: T) => T)(prev)
        : newValue
    )
  }, [])

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Ignore removal failures.
    }
    setValue(defaultValue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return [value, set, remove]
}
