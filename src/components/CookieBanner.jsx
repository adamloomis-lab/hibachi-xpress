import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    try {
      if (!localStorage.getItem('hx-cookie-consent')) {
        const t = setTimeout(() => setShow(true), 700)
        return () => clearTimeout(t)
      }
    } catch (_) { /* ignore */ }
  }, [])
  if (!show) return null
  const respond = (choice) => {
    try { localStorage.setItem('hx-cookie-consent', choice) } catch (_) {}
    setShow(false)
  }
  return (
    <div className="cookie" role="region" aria-label="Cookie consent">
      <p>
        This site uses cookies to keep things running smoothly. We never sell your data.{' '}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
      <div className="cookie-btns">
        <button className="btn btn-primary" onClick={() => respond('accepted')}>Got It</button>
        <button className="btn btn-cookie-decline" onClick={() => respond('declined')}>No Thanks</button>
      </div>
    </div>
  )
}
