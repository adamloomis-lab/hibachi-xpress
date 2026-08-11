import { useState } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../data/business.js'

const encode = (data) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&')

export default function JoinBand() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'newsletter', ...Object.fromEntries(data) }),
    })
      .then(() => { setSent(true); form.reset() })
      .catch(() => setErr('Something went wrong. Please try again.'))
  }

  return (
    <section className="section join-sec">
      <div className="wrap join-grid">
        <div className="join-offer" data-reveal="left">
          <div className="eyebrow" style={{ color: 'var(--gold)' }}>Join the List</div>
          <h2>Free YumYum on Your First Online Order</h2>
          <p>Join our list for a free side of our famous homemade YumYum sauce, plus first word on specials and new menu drops.</p>

          {sent ? (
            <div className="form-success">You’re in! Watch your inbox for your free-YumYum code.</div>
          ) : (
            <form
              name="newsletter"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="join-form"
            >
              <input type="hidden" name="form-name" value="newsletter" />
              <p className="hp"><label>Skip: <input name="bot-field" /></label></p>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@email.com"
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-primary">Get My YumYum</button>
            </form>
          )}
          {err && <p style={{ color: '#ffb3bd', marginTop: '0.6rem' }}>{err}</p>}
          <p className="join-fine">No spam. Unsubscribe anytime.</p>
        </div>

        <div className="join-catering" data-reveal="right">
          <h3>Catering &amp; Large Orders</h3>
          <p>Feeding a party, office or team? We’ll build a hibachi spread for the whole crew.</p>
          <div className="join-catering-actions">
            <Link to="/locations#contact" className="btn btn-ghost">Ask About Catering</Link>
            <a href={business.phoneHref} className="btn btn-ghost">Call {business.phone}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
