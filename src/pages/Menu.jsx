import Seo from '../components/Seo.jsx'
import Hanko from '../components/Hanko.jsx'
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

const TAG_LABEL = { favorite: 'Fan Favorite', veggie: 'Veggie' }

function Tag({ tag }) {
  if (!tag) return null
  return <span className={`dish-tag tag-${tag}`}>{TAG_LABEL[tag]}</span>
}

function DishCard({ item }) {
  return (
    <article className={`dish-card ${item.photo ? '' : 'dish-card-plain'}`}>
      {item.photo ? (
        <div className="dish-ph">
          <img src={item.photo} alt={`Hibachi ${item.name}`} loading="lazy" width="360" height="270" />
          <Tag tag={item.tag} />
        </div>
      ) : (
        <div className="dish-plain-top"><Tag tag={item.tag} /></div>
      )}
      <div className="dish-body">
        <div className="dish-top">
          <h3>{item.name}</h3>
          <span className="dish-price">{price(item.price)}</span>
        </div>
        {item.desc && <p>{item.desc}</p>}
      </div>
    </article>
  )
}

function ListCategory({ cat }) {
  return (
    <div className="menu-cat" id={cat.id} data-reveal>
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
  )
}

export default function Menu() {
  const entrees = menu.find((c) => c.id === 'entrees')
  const rest = menu.filter((c) => c.id !== 'entrees')

  return (
    <>
      <Seo
        path="/menu"
        title="Menu"
        description="The full Hibachi Xpress menu: hibachi entrées (steak, chicken, shrimp, salmon, scallops), rice curries, wing combos, kids meals, appetizers, signature sauces and desserts. Cuyahoga Falls, OH."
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

      {/* YumYum callout */}
      <div className="yumyum-callout">
        <div className="wrap">
          <Hanko size={48} />
          <div>
            <strong>Don’t skip the YumYum.</strong> Our homemade signature sauce is the one locals call the best they’ve ever had. Add it to anything.
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          {/* ENTRÉES as photo cards */}
          <div className="menu-cat" id="entrees" data-reveal>
            <div className="head">
              <h2>{entrees.title}</h2>
              {entrees.note && <span className="note">{entrees.note}</span>}
            </div>
            <div className="dish-grid reveal-group">
              {entrees.items.map((it) => (
                <DishCard item={it} key={it.name} />
              ))}
            </div>
          </div>

          {/* Remaining categories as lists */}
          {rest.map((cat) => (
            <ListCategory cat={cat} key={cat.id} />
          ))}

          <p className="form-note" style={{ marginTop: '2rem' }}>
            Prices shown match our online ordering menu and are subject to change. Please call <a href={business.phoneHref}>{business.phone}</a> for the latest specials and availability.
          </p>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap">
          <h2>Ready to Eat?</h2>
          <p style={{ maxWidth: '46ch', margin: '0 auto 1.4rem' }}>Order online for pickup or delivery. Fresh hibachi in minutes.</p>
          <a className="btn btn-ghost" href={business.order.direct} target="_blank" rel="noopener">Order Now</a>
        </div>
      </section>
    </>
  )
}
