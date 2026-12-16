import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './sr.css'

/* Smart Radio lives on this site as a separate product section:
   every page under /smart-radio shares this sub-navigation, while the
   site header and footer stay exactly as on the Secretly pages. */

export const SR = {
  name: 'Smart Radio',
  playUrl: 'https://play.google.com/store/apps/details?id=com.ikwillex.smartradio',
  packageId: 'com.ikwillex.smartradio',
  email: 'support@secretlyapp.com',
  operator: 'SIA Secretly',
  regNo: '40203722244',
  address: 'Pāvila Rozīša iela 1–13, Valmiera, Valmieras nov., LV-4201, Latvia',
}

const LINKS = [
  { to: '/smart-radio', label: 'Overview' },
  { to: '/smart-radio/privacy-policy', label: 'Privacy' },
  { to: '/smart-radio/terms-of-use', label: 'Terms' },
  { to: '/smart-radio/content-policy', label: 'Content policy' },
  { to: '/smart-radio/delete-account', label: 'Delete account' },
]

export default function SrShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const here = pathname.replace(/\/+$/, '') || '/'
  return (
    <div className="sr">
      <div className="sr-nav">
        <div className="container">
          <nav className="sr-nav__inner" aria-label="Smart Radio">
            <Link to="/smart-radio" className="sr-nav__brand">
              <img src="/smart-radio/icon.webp" alt="" width={30} height={30} />
              Smart Radio <small>by SIA Secretly</small>
            </Link>
            <div className="sr-nav__links">
              {LINKS.map((l) => (
                <Link key={l.to} to={l.to} aria-current={here === l.to ? 'page' : undefined}>{l.label}</Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
      {children}
    </div>
  )
}

/* Common frame for the four legal documents. */
export function SrDoc({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return (
    <SrShell>
      <section className="sr-doc">
        <div className="container">
          <header className="sr-doc__head">
            <p className="sr-label">Smart Radio · Legal</p>
            <h1>{title}</h1>
            <p className="sr-doc__meta">{meta}</p>
          </header>
          <div className="prose">{children}</div>
        </div>
      </section>
    </SrShell>
  )
}
