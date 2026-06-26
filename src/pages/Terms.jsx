import Seo from '../components/Seo.jsx'
import { business } from '../data/business.js'

export default function Terms() {
  return (
    <>
      <Seo path="/terms" title="Terms of Service" description="The terms governing your use of the Hibachi Xpress website." />
      <section className="section">
        <div className="wrap prose">
          <h1>Terms of Service</h1>
          <p className="form-note">Last updated: {new Date().getFullYear()}</p>

          <p>Welcome to the {business.name} website. By using this site, you agree to these terms.</p>

          <h2>Use of This Site</h2>
          <p>This website is provided for general information about our menu, hours and location. We work to keep it accurate, but menu items, prices and hours may change without notice. Please call <a href={business.phoneHref}>{business.phone}</a> to confirm current details.</p>

          <h2>Online Ordering</h2>
          <p>Orders placed through third-party platforms (such as Grubhub and Postmates) are subject to those platforms’ terms, pricing and fees. We are not responsible for the content or policies of external websites we link to.</p>

          <h2>Intellectual Property</h2>
          <p>The Hibachi Xpress name, logo, photos and content on this site are the property of {business.name} and may not be used without permission.</p>

          <h2>Limitation of Liability</h2>
          <p>This site is provided “as is.” To the fullest extent permitted by law, {business.name} is not liable for any damages arising from your use of the site.</p>

          <h2>Contact</h2>
          <p>Questions? Reach us at <a href={business.phoneHref}>{business.phone}</a> or {business.address.full}.</p>
        </div>
      </section>
    </>
  )
}
