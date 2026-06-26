import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    try {
      if (!localStorage.getItem('hx-cookie-consent')) setShow(true)
    } catch (_) { /* ignore */ }
  }, [])
  if (!show) return null
  const accept = () => {
    try { localStorage.setItem('hx-cookie-consent', 'accepted') } catch (_) {}
    setShow(false)
  }
  return (
    <div className="cookie" role="dialog" aria-label="Cookie notice">
      <p>
        We use minimal cookies to make this site work and understand how it’s used.
        See our <Link to="/privacy">Privacy Policy</Link>.
      </p>
      <button className="btn btn-primary" onClick={accept}>Got it</button>
    </div>
  )
}
