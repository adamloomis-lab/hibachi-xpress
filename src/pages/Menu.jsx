import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { menu } from '../data/menu.js'
import { SITE_URL, business } from '../data/business.js'

const price = (p) => (Number.isInteger(p) ? `$${p}` : `$${p.toFixed(2)}`)

const menuSchema = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: `${business.name} Menu`,
  url: SITE_URL + '/menu',
  hasMenuSection: menu.map((cat) => ({
    '@type': 'MenuSection',
    name: cat.title,
    hasMenuItem: cat.items.map((it) => ({
      '@type': 'MenuItem',
      name: it.name,
      ...(it.desc ? { description: it.desc } : {}),
      offers: { '@type': 'Offer', price: it.price.toFixed(2), priceCurrency: 'USD' },
    })),
  })),
}

export default function Menu() {
  return (
    <>
      <Seo
        path="/menu"
        title="Menu"
        description="The full Hibachi Xpress menu — hibachi entrées (steak, chicken, shrimp, salmon, scallops), combos, kids meals, appetizers, signature sauces and beverages. Cuyahoga Falls, OH."
        jsonLd={menuSchema}
      />

      <section className="page-hero">
        <img src="/photos/steak-hibachi.webp" alt="" />
        <div className="wrap">
          <div className="eyebrow" style={{ color: '#ffb3bd' }}>Our Menu</div>
          <h1>The Menu</h1>
          <p>Authentic hibachi grilled fresh to order. Every entrée comes with white rice, mixed veggies & your choice of signature sauce.</p>
          <div style={{ marginTop: '1.4rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href={business.order.direct} target="_blank" rel="noopener">Order Online</a>
            <a href={business.phoneHref} className="btn btn-ghost">Call to Order</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {menu.map((cat) => (
            <div className="menu-cat" key={cat.id} id={cat.id} data-reveal>
              <div className="head">
                <h2>{cat.title}</h2>
                {cat.note && <span className="note">{cat.note}</span>}
              </div>
              <div className="menu-list">
                {cat.items.map((it) => (
                  <div className="menu-row" key={it.name}>
                    <span className="nm">
                      {it.name}
                      {it.desc && <small>{it.desc}</small>}
                    </span>
                    <span className="dots" aria-hidden="true" />
                    <span className="pr">{price(it.price)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <p className="form-note" style={{ marginTop: '2rem' }}>
            Prices shown match our online ordering menu and are subject to change. Please call <a href={business.phoneHref}>{business.phone}</a> for the latest specials and availability.
          </p>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap">
          <h2>Ready to Eat?</h2>
          <p style={{ maxWidth: '46ch', margin: '0 auto 1.4rem' }}>Order online for pickup or delivery — fresh hibachi in minutes.</p>
          <a className="btn btn-ghost" href={business.order.direct} target="_blank" rel="noopener">Order Now</a>
        </div>
      </section>
    </>
  )
}
