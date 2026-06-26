import { useEffect, useRef, useState } from 'react'

// Counts from 0 → end when scrolled into view. SSR/no-JS/reduced-motion render
// the final value immediately (val initialises to `end`).
export default function CountUp({ end, prefix = '', suffix = '', duration = 1100 }) {
  const [val, setVal] = useState(end)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    setVal(0) // reset before animating (section is below the fold, no visible flash)

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true
            io.disconnect()
            const begin = performance.now()
            const step = (now) => {
              const p = Math.min(1, (now - begin) / duration)
              const eased = 1 - Math.pow(1 - p, 3)
              setVal(Math.round(eased * end))
              if (p < 1) requestAnimationFrame(step)
            }
            requestAnimationFrame(step)
          }
        })
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [end, duration])

  return (
    <span ref={ref}>
      {prefix}{val}{suffix}
    </span>
  )
}
