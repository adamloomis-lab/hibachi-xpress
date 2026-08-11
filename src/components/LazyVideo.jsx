import { useEffect, useRef, useState } from 'react'

// Loads the video source only when it scrolls near the viewport, so below-the-fold
// videos don't cost bandwidth or block the initial load. Poster shows until then.
export default function LazyVideo({ src, poster, className, style }) {
  const ref = useRef(null)
  const [load, setLoad] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setLoad(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setLoad(true)
            io.disconnect()
          }
        })
      },
      { rootMargin: '250px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Once the source is added, tell the element to load & autoplay
  useEffect(() => {
    if (load && ref.current) {
      ref.current.load()
    }
  }, [load])

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    >
      {load && <source src={src} type="video/mp4" />}
    </video>
  )
}
