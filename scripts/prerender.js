// Writes real HTML and SEO tags into dist/ so search engines can read the pages.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render, site, seo } from '../dist-ssr/prerender.js'

const real = (v) => v && !v.startsWith('[')
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: site.name,
  url: `${site.url}/`,
  image: `${site.url}/logo.png`,
  menu: `${site.url}/menu.html`,
  servesCuisine: ['Burgers', 'Pizza', 'Yemeni'],
  address: { '@type': 'PostalAddress', streetAddress: site.area, addressLocality: 'Addis Ababa', addressCountry: 'ET' },
  ...(real(site.phone) && { telephone: site.phone }),
  ...(real(site.hoursSchema) && { openingHours: site.hoursSchema }),
}

for (const [page, { path, title, description }] of Object.entries(seo)) {
  const file = `dist${path === '/' ? '/index.html' : path}`
  const url = site.url + path
  const head = `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site.url}/logo.png" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`
  writeFileSync(file, readFileSync(file, 'utf8')
    .replace('<!--seo-->', head)
    .replace('<div id="root"></div>', `<div id="root">${render(page)}</div>`))
}

const urls = Object.values(seo).map((p) => `<url><loc>${site.url}${p.path}</loc></url>`).join('')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true })
