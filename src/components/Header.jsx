import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Phone, ShoppingBag, MapPin, Clock, ArrowRight, X, Flame } from 'lucide-react'
import { business, todayStatus } from '../data/business.js'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/order', label: 'Order Online' },
  { to: '/locations', label: 'Locations & Hours' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => { setStatus(todayStatus()) }, [])

  // Scroll lock + Esc to close while the panel is open.
  useEffect(() => {
    if (!open) return
    document.body.classList.add('mnav-lock')
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('mnav-lock')
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
    <header className="site-header">
      <div className="wrap nav">
        <Link to="/" className="brand" aria-label={`${business.name} home`}>
          <img src="/logo-full.png" alt={`${business.name} logo`} width="104" height="110" />
        </Link>

        <nav id="primary-nav" className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta">
          <a className="nav-phone" href={business.phoneHref}>{business.phone}</a>
          <a className="btn btn-primary" href={business.order.direct} target="_blank" rel="noopener">Order Online</a>
          <button
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            onClick={() => setOpen(true)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>

    {/* Elevated mobile nav — sibling of <header> so the header's backdrop-filter
        does not create a containing block that clamps these fixed overlays. */}
    <div
        className={`mnav-backdrop${open ? ' open' : ''}`}
        hidden={!open}
        onClick={() => setOpen(false)}
      />
      <div
        id="mobile-nav-panel"
        className={`mnav-panel${open ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <div className="mnav-top">
          <img src="/logo-full.png" alt={`${business.name} logo`} />
          <button className="mnav-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X size={22} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>

        <span className="mnav-badge">
          <span className="pdot" aria-hidden="true" />
          <Flame size={14} strokeWidth={2.4} aria-hidden="true" />
          Cooked fresh off the flame
        </span>

        <nav className="mnav-links" aria-label="Mobile primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}>
              {l.label}
              <ArrowRight className="arr" size={22} strokeWidth={2.2} aria-hidden="true" />
            </NavLink>
          ))}
        </nav>

        <div className="mnav-cta">
          <a className="btn btn-primary btn-sheen" href={business.order.direct} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
            <ShoppingBag size={17} strokeWidth={2.3} aria-hidden="true" /> Order Online
          </a>
          <a className="btn btn-ghost" href={business.phoneHref} onClick={() => setOpen(false)} style={{ borderColor: 'rgba(255,255,255,0.4)' }}>
            <Phone size={17} strokeWidth={2.3} aria-hidden="true" /> {business.phone}
          </a>
        </div>

        <div className="mnav-foot">
          <a href={business.mapsLink} target="_blank" rel="noopener">
            <MapPin size={18} strokeWidth={2.2} aria-hidden="true" />
            {business.address.street}, {business.address.city}, {business.address.state} {business.address.zip}
          </a>
          <div>
            <Clock size={18} strokeWidth={2.2} aria-hidden="true" />
            <span>{status ? status.label : 'Open 7 days · Mon 3-10 PM, Tue-Sun 1-10 PM'}</span>
          </div>
        </div>
      </div>
    </>
  )
}
