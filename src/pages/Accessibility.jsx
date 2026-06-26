import Seo from '../components/Seo.jsx'
import { business } from '../data/business.js'

export default function Accessibility() {
  return (
    <>
      <Seo path="/accessibility" title="Accessibility Statement" description="Hibachi Xpress is committed to making this website accessible to everyone under WCAG 2.1 AA." />
      <section className="section">
        <div className="wrap prose">
          <h1>Accessibility Statement</h1>
          <p className="form-note">Last updated: June 2026</p>

          <h2>Our commitment</h2>
          <p>
            {business.name} is committed to ensuring this website is accessible to people of all
            abilities. This site is built to WCAG 2.1 AA, the standard referenced by the ADA for
            web accessibility. We review and update our accessibility practices on an ongoing basis.
          </p>

          <h2>What we have done</h2>
          <p>Among the steps we have taken to support accessible use of this site:</p>
          <ul>
            <li>
              Keyboard navigation: skip links are provided so keyboard and screen reader users can
              bypass navigation and get straight to the main content.
            </li>
            <li>
              Focus indicators: a visible outline appears on every interactive element when
              navigated by keyboard.
            </li>
            <li>
              Color contrast: text colors meet the 4.5:1 minimum contrast ratio for readability by
              people with low vision.
            </li>
            <li>
              Screen reader labels: all form fields, buttons, and interactive elements have
              descriptive labels.
            </li>
            <li>
              Motion sensitivity: animations automatically reduce for users who have the Reduce
              Motion preference enabled on their device.
            </li>
          </ul>

          <h2>Report an issue</h2>
          <p>
            If you encounter any accessibility barrier on this site, please contact us and we will
            address it promptly. You can reach us by phone at{' '}
            <a href={business.phoneHref}>{business.phone}</a> or visit us at{' '}
            {business.address.full}.
          </p>
        </div>
      </section>
    </>
  )
}
