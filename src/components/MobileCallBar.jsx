import { Phone, ShoppingBag } from 'lucide-react'
import { business } from '../data/business.js'

export default function MobileCallBar() {
  return (
    <div className="mobile-cta" aria-label="Quick actions">
      <a className="mcta-call" href={business.phoneHref}>
        <Phone size={18} strokeWidth={2.2} aria-hidden="true" />
        Call
      </a>
      <a className="mcta-order" href={business.order.direct} target="_blank" rel="noopener">
        <ShoppingBag size={18} strokeWidth={2.2} aria-hidden="true" />
        Order Online
      </a>
    </div>
  )
}
