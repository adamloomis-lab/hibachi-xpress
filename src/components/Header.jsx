import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { business } from '../data/business.js'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/order', label: 'Order Online' },
  { to: '/locations', label: 'Locations & Hours' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link to="/" className="brand" aria-label={`${business.name} home`}>
          <img src="/logo-full.png" alt={`${business.name} logo`} width="104" height="110" />
        </Link>

        <nav id="primary-nav" className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta">
          <a className="nav-phone" href={business.phoneHref}>{business.phone}</a>
          <a className="btn btn-primary" href={business.order.direct} target="_blank" rel="noopener">Order Online</a>
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  )
}
