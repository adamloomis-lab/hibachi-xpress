import { useState, useEffect } from 'react'
import Seo from '../components/Seo.jsx'
import { business, todayStatus } from '../data/business.js'

const encode = (data) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&')

export default function Locations() {
  const [status, setStatus] = useState(null)
  const [todayIdx, setTodayIdx] = useState(-1)
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => {
    setStatus(todayStatus())
    setTodayIdx(new Date().getDay()) // 0 Sun .. 6 Sat
  }, [])

  // hours array is Mon..Sun (index 0=Mon). Map JS getDay (0=Sun) → array index.
  const jsToArr = (d) => (d === 0 ? 6 : d - 1)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...Object.fromEntries(data) }),
    })
      .then(() => { setSent(true); form.reset() })
      .catch(() => setErr('Something went wrong — please call us at ' + business.phone + '.'))
  }

  return (
    <>
      <Seo
        path="/locations"
        title="Locations & Hours"
        description={`Visit Hibachi Xpress at ${business.address.full}. Open Tue–Sun 1–10 PM. Get directions, hours and contact info, or send us a message.`}
      />

      <section className="page-hero">
        <img src="/photos/chicken-hibachi.webp" alt="" />
        <div className="wrap">
          <div className="eyebrow" style={{ color: '#ffb3bd' }}>Visit Us</div>
          <h1>Locations &amp; Hours</h1>
          <p>Find us on Munroe Falls Ave in Cuyahoga Falls — grab fresh hibachi to go.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap loc-grid reveal-group">
          {/* LEFT: info + hours */}
          <div>
            <div className="info-card" style={{ marginBottom: '1.4rem' }}>
              <h3 style={{ marginBottom: '0.6rem' }}>Cuyahoga Falls</h3>
              {status && (
                <div className={`status-pill ${status.open ? 'open' : 'closed'}`} style={{ marginBottom: '0.9rem' }}>
                  <span className="dot" />{status.label}
                </div>
              )}
              <p style={{ marginBottom: '0.3rem' }}><strong>{business.address.street}</strong></p>
              <p style={{ marginBottom: '0.9rem', color: 'var(--muted)' }}>{business.address.city}, {business.address.state} {business.address.zip}</p>
              <p style={{ marginBottom: '1.2rem' }}>
                <a href={business.phoneHref} style={{ color: 'var(--red)', fontWeight: 600 }}>{business.phone}</a>
              </p>
              <a className="btn btn-dark" href={business.mapsLink} target="_blank" rel="noopener">Get Directions</a>
            </div>

            <div className="info-card">
              <h3 style={{ marginBottom: '0.8rem' }}>Hours</h3>
              <table className="hours-table">
                <tbody>
                  {business.hours.map((h, i) => (
                    <tr key={h.day} className={todayIdx >= 0 && jsToArr(todayIdx) === i ? 'today' : ''}>
                      <td>{h.day}</td>
                      <td>{h.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT: map + form */}
          <div>
            <iframe
              className="map-embed"
              src={business.mapEmbed}
              title={`Map to ${business.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ marginBottom: '1.4rem' }}
            />

            <div className="info-card">
              <h3 style={{ marginBottom: '0.3rem' }}>Send Us a Message</h3>
              <p className="form-note" style={{ marginBottom: '1.2rem' }}>
                Questions, catering, or feedback? We’ll get back to you. For fastest service, call <a href={business.phoneHref}>{business.phone}</a>.
              </p>

              {sent ? (
                <div className="form-success">Thanks! Your message has been sent — we’ll be in touch soon.</div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hp">
                    <label>Don’t fill this out: <input name="bot-field" /></label>
                  </p>
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" type="text" required autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required autoComplete="email" />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone (optional)</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" />
                  </div>
                  <div className="field">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" required />
                  </div>
                  {err && <p style={{ color: 'var(--red)' }}>{err}</p>}
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
