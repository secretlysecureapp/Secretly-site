import { Head } from 'vite-react-ssg'
import { useLocation } from 'react-router-dom'
import { getSeo, OG_IMAGE, SITE_ORIGIN } from '../seo'

/* ──────────────────────────────────────────────────────────────
   Per-page <head> manager.

   Rendered once inside the app shell. On every route it injects a
   UNIQUE title, description, and a self-referencing canonical /
   og:url — fixing the previous behaviour where every page declared
   the homepage as its canonical and shared one title/description.

   Static / shared tags (charset, viewport, theme-color, icons,
   og:image, twitter:card, og:site_name …) stay in index.html.
   ────────────────────────────────────────────────────────────── */
export default function Seo() {
  const { pathname } = useLocation()
  // Individual blog posts manage their own <head> (title/canonical/JSON-LD)
  // in BlogPost.tsx, so the shell-level manager steps aside for them.
  if (pathname.startsWith('/blog/')) return null
  const { title, description, canonical, indexable } = getSeo(pathname)
  // Smart Radio is a separate product — its pages share its own preview image.
  const ogImage = pathname.startsWith('/smart-radio') ? `${SITE_ORIGIN}/smart-radio/og.png` : OG_IMAGE

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={indexable ? 'index, follow' : 'noindex, follow'} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph (per-page) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter (per-page) */}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Head>
  )
}
