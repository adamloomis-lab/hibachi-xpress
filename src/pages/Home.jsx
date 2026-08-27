import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { business, SITE_URL } from '../data/business.js'
import { favorites } from '../data/menu.js'
import { reviews } from '../data/reviews.js'
import CountUp from '../components/CountUp.jsx'
import LazyVideo from '../components/LazyVideo.jsx'
import Faq from '../components/Faq.jsx'
import JoinBand from '../components/JoinBand.jsx'
import Noren from '../components/Noren.jsx'

const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: business.name,
  description: business.description,
  servesCuisine: ['Japanese', 'Hibachi', 'Teppanyaki', 'Asian'],
  priceRange: business.priceRange,
  url: SITE_URL,
  telephone: business.phoneHref.replace('tel:', ''),
  image: SITE_URL + '/og-image.jpg',
  logo: SITE_URL + '/logo-full.png',
  hasMenu: SITE_URL + '/menu',
  acceptsReservations: false,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.zip,
    addressCountry: 'US',
  },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  openingHours: business.schemaHours,
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: business.rating.value,
    reviewCount: business.rating.count,
  },
}

function Icon({ d }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <Seo path="/" jsonLd={restaurantSchema} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-media">
          <video
            autoPlay muted loop playsInline
            poster="/media/hero-poster.jpg"
            aria-hidden="true"
          >
            <source src="/media/hero-cook.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="wrap hero-inner">
          <h1>Fresh Off<br />the <span className="flame">Flame.</span></h1>
          <p>
            Authentic Japanese hibachi, grilled to order in Cuyahoga Falls. Bold flavor,
            generous portions, and our famous homemade YumYum sauce.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={business.order.direct} target="_blank" rel="noopener">Order Online</a>
            <Link to="/menu" className="btn btn-ghost">View the Menu</Link>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="trust-strip">
        <div className="wrap">
          <span>🔥 <b>Grilled fresh</b> to order</span>
          <span>🥡 <b>Pickup &amp; delivery</b> available</span>
          <span>📍 <b>Cuyahoga Falls</b>, Ohio</span>
          <span>⭐ <b>Loved by locals</b></span>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="wrap center" data-reveal>
          <div className="eyebrow">Why Hibachi Xpress</div>
          <h2>Hot, Fast &amp; Made for You</h2>
        </div>
        <div className="wrap" style={{ marginTop: '2.4rem' }}>
          <div className="features reveal-group">
            <div className="feature">
              <div className="ico"><Icon d={<><path d="M13 2 3 14h7l-1 8 11-12h-7l0-8Z"/></>} /></div>
              <h3>Lightning Fast</h3>
              <p>Most pickup orders are ready in 15-20 minutes. Hibachi without the wait.</p>
            </div>
            <div className="feature">
              <div className="ico"><Icon d={<><path d="M12 2a7 7 0 0 0-7 7c0 3 2 5 2 8h10c0-3 2-5 2-8a7 7 0 0 0-7-7Z"/><path d="M9 21h6"/></>} /></div>
              <h3>Fresh Daily</h3>
              <p>Every entrée is seared on the flat-top to order with quality meats and crisp veggies.</p>
            </div>
            <div className="feature">
              <div className="ico"><Icon d={<><path d="M12 21s-7-4.5-7-10a7 7 0 0 1 14 0c0 5.5-7 10-7 10Z"/><circle cx="12" cy="11" r="2.5"/></>} /></div>
              <h3>Cuyahoga Proud</h3>
              <p>A local favorite on Munroe Falls Ave, serving the Falls with charisma and a smile.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR FAVORITES */}
      <section className="section" style={{ background: 'var(--card)' }}>
        <div className="wrap center" data-reveal>
          <div className="eyebrow">Straight Off the Grill</div>
          <h2>Our Favorites</h2>
          <p className="lead">Served with white rice, mixed veggies & your choice of signature sauce.</p>
        </div>
        <div className="wrap" style={{ marginTop: '2.4rem' }}>
          <div className="cards reveal-group">
            {favorites.map((f) => (
              <article className="card" key={f.name}>
                <div className="ph"><img src={f.photo} alt={f.name} loading="lazy" width="400" height="300" /></div>
                <div className="body">
                  <div className="top">
                    <h3>{f.name}</h3>
                    <span className="price">${f.price.toFixed(2)}</span>
                  </div>
                  <p>{f.blurb}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="center" style={{ marginTop: '2.2rem' }}>
            <Link to="/menu" className="btn btn-outline">See the Full Menu</Link>
          </div>
        </div>
      </section>

      {/* ABOUT SPLIT */}
      <section className="section">
        <div className="wrap split">
          <div className="media" data-reveal="left">
            <LazyVideo src="/media/plate.mp4" poster="/photos/combo-hibachi.webp" />
          </div>
          <div data-reveal="right">
            <div className="eyebrow">About Us</div>
            <h2>Hibachi the Way It Should Be</h2>
            <p>
              Hibachi Xpress brings the energy of the teppanyaki grill to Cuyahoga Falls. Under its
              welcoming owners, every order is cooked fresh on the flat-top: steak, chicken, shrimp,
              salmon and scallops piled high with rice and vegetables.
            </p>
            <p>
              Locals rave about the generous portions, the spotless kitchen, and that homemade YumYum
              sauce you’ll want on everything. Skip the sit-down wait. Grab it hot and fresh to go.
            </p>
            <div className="stats">
              <div className="stat"><b><CountUp prefix="15-" end={20} /></b><span>min pickup</span></div>
              <div className="stat"><b><CountUp prefix="$" end={12} suffix="+" /></b><span>full entrées</span></div>
              <div className="stat"><b><CountUp end={7} /></b><span>days a week</span></div>
            </div>
            <div style={{ marginTop: '1.6rem' }}>
              <Link to="/locations" className="btn btn-dark">Find Us &amp; Hours</Link>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section reviews-sec">
        <div className="wrap center" data-reveal>
          <div className="eyebrow">What Locals Say</div>
          <h2>Loved in the Falls</h2>
        </div>
        <div className="wrap">
          <div className="reviews reveal-group">
            {reviews.slice(0, 3).map((r) => (
              <div className="review" key={r.name}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p>“{r.text}”</p>
                <div className="who">{r.name}</div>
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: '2rem' }}>
            <a className="btn btn-ghost" href="https://www.google.com/maps?q=Hibachi+Xpress+Cuyahoga+Falls" target="_blank" rel="noopener">Read More on Google</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Faq />

      {/* JOIN + CATERING */}
      <JoinBand />

      <Noren dark />

      {/* SIZZLE BAND */}
      <section className="sizzle">
        <LazyVideo className="sizzle-video" src="/media/sizzle.mp4" poster="/photos/steak-hibachi.webp" />
        <div className="wrap" data-reveal="zoom">
          <h2 style={{ color: '#fff' }}>Hungry Yet?</h2>
          <p style={{ color: '#f1e9df', maxWidth: '46ch', margin: '0 auto 1.4rem' }}>
            Order pickup or delivery and have fresh hibachi on its way in minutes.
          </p>
          <a className="btn btn-primary" href={business.order.direct} target="_blank" rel="noopener">Start Your Order</a>
        </div>
      </section>
    </>
  )
}
