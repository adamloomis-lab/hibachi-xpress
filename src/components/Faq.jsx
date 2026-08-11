import { Head } from 'vite-react-ssg'
import { faqs } from '../data/faq.js'
import Hanko from './Hanko.jsx'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function Faq() {
  return (
    <section className="section faq-sec seigaiha">
      <Head>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Head>
      <div className="wrap center" data-reveal>
        <div className="hanko-eyebrow"><Hanko size={40} /></div>
        <div className="eyebrow">Good to Know</div>
        <h2>Questions, Answered</h2>
      </div>
      <div className="wrap faq-list" data-reveal>
        {faqs.map((f) => (
          <details className="faq-item" key={f.q}>
            <summary>
              <span>{f.q}</span>
              <svg className="faq-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </summary>
            <div className="faq-answer"><p>{f.a}</p></div>
          </details>
        ))}
      </div>
    </section>
  )
}
