import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo path="/404" title="Page Not Found" description="The page you’re looking for can’t be found." />
      <section className="section center" style={{ minHeight: '52vh', display: 'grid', placeItems: 'center' }}>
        <div className="wrap">
          <div className="eyebrow">404</div>
          <h1>Page Not Found</h1>
          <p className="lead">Looks like that page slid off the grill. Let’s get you back to the good stuff.</p>
          <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', marginTop: '1.4rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">Back Home</Link>
            <Link to="/menu" className="btn btn-outline">View Menu</Link>
          </div>
        </div>
      </section>
    </>
  )
}
