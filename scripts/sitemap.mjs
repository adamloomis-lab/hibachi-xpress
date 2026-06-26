// Generates sitemap.xml into dist/ after build.
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SITE_URL = 'https://hibachixpresscuyahogafalls.com'
const routes = [
  { path: '/', priority: '1.0' },
  { path: '/menu', priority: '0.9' },
  { path: '/order', priority: '0.9' },
  { path: '/locations', priority: '0.8' },
  { path: '/privacy', priority: '0.3' },
  { path: '/terms', priority: '0.3' },
  { path: '/accessibility', priority: '0.3' },
]
const today = new Date().toISOString().slice(0, 10)

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === '/' ? '' : r.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`

writeFileSync(resolve('dist', 'sitemap.xml'), xml)
console.log('✓ sitemap.xml written (' + routes.length + ' urls)')
