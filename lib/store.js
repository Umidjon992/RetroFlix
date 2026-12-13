"use client"

import { useCallback, useMemo, useSyncExternalStore } from "react"

// Единое хранилище настроек в localStorage: избранное, подписка, пасхалки.
// Все компоненты подписаны на одно событие, поэтому изменения видны сразу везде.

export const KEYS = {
  favorites: "retroflixFavs",
  plan: "retroflixPlan",
  rainbow: "retroflixRainbow",
  clicker: "retroflixClicker",
  clickCount: "retroflixClickCount",
  admin: "retroflixAdmin",
}

const EVENT = "retroflix:storage"

function subscribe(callback) {
  window.addEventListener("storage", callback)
  window.addEventListener(EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(EVENT, callback)
  }
}

export function readStored(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStored(key, value) {
  try {
    if (value === null || value === undefined) {
      window.localStorage.removeItem(key)
    } else {
      window.localStorage.setItem(key, String(value))
    }
  } catch (error) {
    console.error("Не удалось сохранить настройку:", key, error)
  }
  window.dispatchEvent(new Event(EVENT))
}

const getServerSnapshot = () => null

export function useStoredValue(key, fallback = null) {
  const value = useSyncExternalStore(subscribe, () => readStored(key), getServerSnapshot)
  return value ?? fallback
}

const noopSubscribe = () => () => {}

// true только в браузере после гидратации — чтобы не рисовать данные из localStorage на сервере
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}

function parseFavorites(raw) {
  try {
    const parsed = JSON.parse(raw || "[]")
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const raw = useStoredValue(KEYS.favorites, "[]")
  const favorites = useMemo(() => parseFavorites(raw), [raw])

  const toggleFavorite = useCallback((title) => {
    if (typeof title !== "string" || !title) return
    const current = parseFavorites(readStored(KEYS.favorites))
    const next = current.includes(title) ? current.filter((item) => item !== title) : [...current, title]
    writeStored(KEYS.favorites, JSON.stringify(next))
  }, [])

  return { favorites, toggleFavorite }
}

const PLANS = ["basic", "medium", "pro", "ultra"]

export function usePlan() {
  const stored = useStoredValue(KEYS.plan, "basic")
  const plan = PLANS.includes(stored) ? stored : "basic"
  const setPlan = useCallback((next) => {
    if (PLANS.includes(next)) writeStored(KEYS.plan, next)
  }, [])
  return { plan, setPlan }
}

export function useFlag(key) {
  return useStoredValue(key, "false") === "true"
}
