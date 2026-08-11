import { Head } from 'vite-react-ssg'
import { SITE_URL, business } from '../data/business.js'

export default function Seo({ title, description, path = '/', image = '/og-image.jpg', jsonLd }) {
  const url = SITE_URL + (path === '/' ? '' : path)
  const fullTitle =
    path === '/' ? `${business.name} | Japanese Hibachi in Cuyahoga Falls, OH` : `${title} | ${business.name}`
  const desc = description || business.description
  return (
    <Head>
      <meta charSet="utf-8" />
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SITE_URL + image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={SITE_URL + image} />
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Head>
  )
}
