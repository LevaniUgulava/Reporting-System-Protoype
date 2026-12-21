import { useEffect, useState } from 'react'

/** useState that survives reloads by mirroring the value into localStorage (JSON). */
export const useLocalStorageState = <T>(key: string, initial: T) => {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initial : (JSON.parse(stored) as T)
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked: keep the in-memory value.
    }
  }, [key, value])

  return [value, setValue] as const
}
