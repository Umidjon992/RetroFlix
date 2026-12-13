"use client"

import { useEffect, useState } from "react"

// Настоящая предзагрузка: скачивает картинки и шрифты и сообщает реальный прогресс.
// Процент — это доля ресурсов, которые браузер действительно закончил загружать.

function preloadImage(url, signal) {
  return new Promise((resolve) => {
    const img = new Image()
    const finish = (ok) => {
      img.onload = null
      img.onerror = null
      resolve(ok)
    }
    img.onload = () => finish(true)
    img.onerror = () => finish(false)
    signal.addEventListener("abort", () => finish(false), { once: true })
    img.referrerPolicy = "no-referrer"
    img.decoding = "async"
    img.src = url
  })
}

export function usePreload(urls, { timeout = 8000 } = {}) {
  // +1 — шрифты сайта
  const total = urls.length + 1
  const [state, setState] = useState({ settled: 0, failed: 0, done: false })

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    let settled = 0
    let failed = 0

    const report = (ok) => {
      if (!active) return
      settled += 1
      if (!ok) failed += 1
      setState({ settled, failed, done: settled >= total })
    }

    setState({ settled: 0, failed: 0, done: false })

    const fonts = typeof document !== "undefined" && document.fonts ? document.fonts.ready : Promise.resolve()
    fonts.then(
      () => report(true),
      () => report(false),
    )

    urls.forEach((url) => {
      preloadImage(url, controller.signal).then(report)
    })

    // Не держим пользователя на экране загрузки из-за одной зависшей картинки
    const timer = setTimeout(() => {
      if (!active) return
      controller.abort()
      setState((current) => ({ ...current, done: true }))
    }, timeout)

    return () => {
      active = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [urls, total, timeout])

  return {
    total,
    loaded: state.settled,
    failed: state.failed,
    progress: Math.round((Math.min(state.settled, total) / total) * 100),
    done: state.done,
  }
}
