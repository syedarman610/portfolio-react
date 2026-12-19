import { useEffect, useState } from 'react'

export function Loader() {
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const finish = () => {
      setDone(true)
      window.setTimeout(() => setGone(true), 400)
    }
    if (document.readyState === 'complete') {
      const t = window.setTimeout(finish, 350)
      return () => window.clearTimeout(t)
    }
    window.addEventListener('load', finish, { once: true })
    const fallback = window.setTimeout(finish, 1200)
    return () => {
      window.removeEventListener('load', finish)
      window.clearTimeout(fallback)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`loader ${done ? 'loader-done' : ''}`} aria-hidden={done} aria-label="Loading">
      <div className="loader-circle" role="status" aria-label="Loading" />
    </div>
  )
}
