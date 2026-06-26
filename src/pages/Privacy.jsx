import Seo from '../components/Seo.jsx'
import { business } from '../data/business.js'

export default function Privacy() {
  return (
    <>
      <Seo path="/privacy" title="Privacy Policy" description="How Hibachi Xpress collects and uses information submitted through this website." />
      <section className="section">
        <div className="wrap prose">
          <h1>Privacy Policy</h1>
          <p className="form-note">Last updated: {new Date().getFullYear()}</p>

          <p>This Privacy Policy explains how {business.name} (“we,” “us”) handles information collected through this website. We respect your privacy and collect only what we need to respond to you.</p>

          <h2>Information We Collect</h2>
          <p>When you use our contact form, we collect the name, email address, phone number (if provided) and message you submit. We do not sell or rent your personal information to anyone.</p>

          <h2>How We Use It</h2>
          <ul>
            <li>To respond to your questions, feedback or catering inquiries.</li>
            <li>To improve our menu, service and website.</li>
          </ul>

          <h2>Cookies &amp; Analytics</h2>
          <p>This site uses minimal cookies to remember your cookie-notice choice and to understand general, anonymized site usage. You can disable cookies in your browser settings at any time.</p>

          <h2>Third-Party Ordering</h2>
          <p>Online ordering is handled by third parties such as Grubhub and Postmates. When you place an order, their own privacy policies apply.</p>

          <h2>Contact</h2>
          <p>Questions about this policy? Call us at <a href={business.phoneHref}>{business.phone}</a> or visit us at {business.address.full}.</p>
        </div>
      </section>
    </>
  )
}
