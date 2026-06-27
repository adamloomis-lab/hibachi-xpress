import { useState, useEffect } from 'react'
import { Phone, ShoppingBag } from 'lucide-react'
import { business } from '../data/business.js'

// Desktop-only floating CTA pill. Reveals after the user scrolls past the hero
// (roughly one viewport) so it never competes with the hero's own actions.
export default function DesktopCtaPill() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`desk-cta${show ? ' show' : ''}`} aria-hidden={!show}>
      <a className="dc-call" href={business.phoneHref}>
        <Phone size={16} strokeWidth={2.4} aria-hidden="true" /> Call
      </a>
      <a className="dc-order" href={business.order.direct} target="_blank" rel="noopener">
        <ShoppingBag size={16} strokeWidth={2.4} aria-hidden="true" /> Order Online
      </a>
    </div>
  )
}
