import { useState, useEffect } from 'react'
import { HelpCircle, UtensilsCrossed, MessageCircle, Phone } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { FluidField, IconCardSelect, SuccessCheck } from '../components/FluidField.jsx'
import { business, todayStatus } from '../data/business.js'

const TOPICS = [
  { value: 'General Question', label: 'Question', Icon: HelpCircle },
  { value: 'Catering', label: 'Catering', Icon: UtensilsCrossed },
  { value: 'Feedback', label: 'Feedback', Icon: MessageCircle },
]

const encode = (data) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&')

export default function Locations() {
  const [status, setStatus] = useState(null)
  const [todayIdx, setTodayIdx] = useState(-1)
  const [sent, setSent] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [topic, setTopic] = useState(TOPICS[0].value)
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
    // Capture the submitter's first name before reset for the thank-you.
    const fn = String(data.get('name') || '').trim().split(/\s+/)[0]
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...Object.fromEntries(data) }),
    })
      .then(() => { setFirstName(fn); setSent(true); form.reset() })
      .catch(() => setErr('Something went wrong. Please call us at ' + business.phone + '.'))
  }

  return (
    <>
      <Seo
        path="/locations"
        title="Locations & Hours"
        description={`Visit Hibachi Xpress at ${business.address.full}. Open Mon 3-10 PM, Tue-Sun 1-10 PM. Get directions, hours and contact info, or send us a message.`}
      />

      <section className="page-hero">
        <img src="/photos/chicken-hibachi.webp" alt="" />
        <div className="wrap">
          <div className="eyebrow" style={{ color: '#ffb3bd' }}>Visit Us</div>
          <h1>Locations &amp; Hours</h1>
          <p>Find us on Munroe Falls Ave in Cuyahoga Falls. Grab fresh hibachi to go.</p>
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

            <div className="info-card" id="contact" style={{ scrollMarginTop: '90px' }}>
              <h3 style={{ marginBottom: '0.3rem' }}>Send Us a Message</h3>
              <p className="form-note" style={{ marginBottom: '1.2rem' }}>
                Questions, catering, or feedback? We’ll get back to you. For fastest service, call <a href={business.phoneHref}>{business.phone}</a>.
              </p>

              {sent ? (
                <div className="thankyou" role="status">
                  <SuccessCheck />
                  <h3>Thank You, {firstName || 'Friend'}!</h3>
                  <p>Your message is on its way to our kitchen. We will get back to you soon.</p>
                  <a className="btn btn-primary" href={business.phoneHref}>
                    <Phone size={17} strokeWidth={2.4} aria-hidden="true" /> Or call us now
                  </a>
                </div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="fluid-form"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hp">
                    <label>Don’t fill this out: <input name="bot-field" /></label>
                  </p>

                  <IconCardSelect
                    name="topic"
                    legend="What can we help with?"
                    value={topic}
                    onChange={setTopic}
                    options={TOPICS}
                  />

                  <FluidField name="name" label="Name" required autoComplete="name" />
                  <FluidField name="email" label="Email" type="email" required autoComplete="email" />
                  <FluidField name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
                  <FluidField name="message" label="Message" textarea required />

                  {err && <p style={{ color: 'var(--red)' }}>{err}</p>}
                  <button type="submit" className="btn btn-primary btn-sheen" style={{ width: '100%' }}>Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
