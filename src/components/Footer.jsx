import { Link } from 'react-router-dom'
import { business } from '../data/business.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="wordmark">Hibachi <span>Xpress</span></div>
            <p>Authentic Japanese hibachi, grilled fresh to order in Cuyahoga Falls — steak, chicken, seafood, rice & veggies with our famous homemade YumYum sauce.</p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/order">Order Online</Link></li>
              <li><Link to="/locations">Locations & Hours</Link></li>
            </ul>
          </div>

          <div>
            <h4>Visit Us</h4>
            <ul>
              <li><a href={business.mapsLink} target="_blank" rel="noopener">{business.address.street}</a></li>
              <li>{business.address.city}, {business.address.state} {business.address.zip}</li>
              <li><a href={business.phoneHref}>{business.phone}</a></li>
            </ul>
          </div>

          <div>
            <h4>Hours</h4>
            <ul>
              <li>Tue – Sun</li>
              <li>1:00 PM – 10:00 PM</li>
              <li>Monday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {business.name} Cuyahoga Falls. All rights reserved.</span>
          <div className="legal-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/accessibility">Accessibility</Link>
          </div>
          <span className="agency-credit">
            Site by{' '}
            <a href="https://adamloomismarketing.com" target="_blank" rel="noopener noreferrer">
              Adam Loomis Marketing
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
