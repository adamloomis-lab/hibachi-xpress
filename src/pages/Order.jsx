import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { business } from '../data/business.js'

export default function Order() {
  return (
    <>
      <Seo
        path="/order"
        title="Order Online"
        description="Order Hibachi Xpress online in Cuyahoga Falls, OH. Order directly from us for pickup or delivery, or use Grubhub, DoorDash, Uber Eats or Postmates."
      />

      <section className="page-hero">
        <img src="/photos/combo-hibachi.webp" alt="" />
        <div className="wrap">
          <div className="eyebrow" style={{ color: '#ffb3bd' }}>Order Online</div>
          <h1>Start Your Order</h1>
          <p>Order fresh hibachi straight from our kitchen for pickup or delivery — or use your favorite delivery app.</p>
          <div style={{ marginTop: '1.4rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href={business.order.direct} target="_blank" rel="noopener">Order Online Now</a>
            <a className="btn btn-ghost" href={business.phoneHref}>Call to Order</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {/* PRIMARY — order directly through the restaurant's own platform */}
          <div className="order-primary" data-reveal>
            <span className="op-badge">★ Official Online Ordering · No App Fees</span>
            <h2>Order Direct from Hibachi Xpress</h2>
            <p>
              Order straight from our kitchen through our official ordering page — the fastest way to
              get your hibachi, with no third-party markup. Pickup or delivery, all in one place.
            </p>
            <a className="btn btn-primary op-btn" href={business.order.direct} target="_blank" rel="noopener">
              Order Online Now
            </a>
          </div>

          {/* SECONDARY — third-party delivery apps */}
          <div className="order-secondary" data-reveal>
            <h3>Also available on your favorite delivery apps</h3>
            <div className="order-grid reveal-group">
              <div className="order-card">
                <div className="logo-row"><strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#ff8000' }}>Grubhub</strong></div>
                <p>Delivery or scheduled pickup with live order tracking.</p>
                <a className="btn btn-outline" href={business.order.grubhub} target="_blank" rel="noopener">Grubhub</a>
              </div>

              <div className="order-card">
                <div className="logo-row"><strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#ff3008' }}>DoorDash</strong></div>
                <p>Fast delivery to your door with live tracking.</p>
                <a className="btn btn-outline" href={business.order.doordash} target="_blank" rel="noopener">DoorDash</a>
              </div>

              <div className="order-card">
                <div className="logo-row"><strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#06c167' }}>Uber Eats</strong></div>
                <p>Fast, tracked delivery straight to your door.</p>
                <a className="btn btn-outline" href={business.order.ubereats} target="_blank" rel="noopener">Uber Eats</a>
              </div>

              <div className="order-card">
                <div className="logo-row"><strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#000' }}>Postmates</strong></div>
                <p>Get Hibachi Xpress delivered through Postmates.</p>
                <a className="btn btn-outline" href={business.order.postmates} target="_blank" rel="noopener">Postmates</a>
              </div>
            </div>
          </div>

          <div className="info-card center" data-reveal style={{ marginTop: '2.4rem', maxWidth: 720, marginInline: 'auto' }}>
            <h3 style={{ marginBottom: '0.4rem' }}>Prefer to Call for Pickup?</h3>
            <p className="form-note" style={{ marginBottom: '1.1rem' }}>
              Call ahead and your order will be ready in about 15–20 minutes at {business.address.street}.
            </p>
            <a className="btn btn-outline" href={business.phoneHref}>Call {business.phone}</a>
          </div>

          <p className="center form-note" style={{ marginTop: '1.6rem' }}>
            Hours: Tue–Sun, 1:00 PM – 10:00 PM · Closed Mondays · <Link to="/menu">View the menu</Link>
          </p>
        </div>
      </section>
    </>
  )
}
