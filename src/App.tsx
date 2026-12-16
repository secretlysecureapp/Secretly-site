import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { useEffect, useRef, type ReactNode } from 'react'
import type { RouteRecord } from 'vite-react-ssg'
import ErrorBoundary   from './components/ErrorBoundary'
import Seo             from './components/Seo'
import Analytics       from './components/Analytics'
import Header          from './components/v2/Header'
import Footer          from './components/v2/Footer'
import SiteEffects     from './components/v2/SiteEffects'
import i18n, { detectPreferredLanguage } from './i18n'

/* ──────────────────────────────────────────────────────────────
   Routes are defined as a data-router array consumed by
   vite-react-ssg, which statically pre-renders each page to HTML.

   IMPORTANT: pages use react-router `lazy` (NOT React.lazy). The SSG
   renderer resolves `lazy` BEFORE rendering, so real page content
   lands in the static HTML. React.lazy + Suspense would render the
   fallback during renderToString, shipping empty pages to crawlers.
   ────────────────────────────────────────────────────────────── */

/* Scroll to top on every client-side route change. */
function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

/* Page transition (v2): content rises in on real navigations only — the
   pre-rendered first paint is never hidden. */
function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const ref = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    const el = ref.current
    if (!el || !el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.animate([
      { opacity: 0, transform: 'translateY(34px) scale(0.97)', filter: 'blur(10px)' },
      { opacity: 1, transform: 'translateY(-4px) scale(1.005)', filter: 'blur(0px)', offset: 0.6 },
      { opacity: 1, transform: 'none' },
    ], { duration: 900, easing: 'cubic-bezier(.3,.9,.3,1)' })
  }, [pathname])
  return <div ref={ref}>{children}</div>
}

/* App shell / layout route — chrome that wraps every page. */
function AppShell() {
  const rootRef = useRef<HTMLDivElement>(null)

  // Apply the visitor's preferred language AFTER hydration so the first
  // client render still matches the English pre-rendered HTML.
  useEffect(() => {
    const lng = detectPreferredLanguage()
    if (lng !== i18n.language) i18n.changeLanguage(lng)
    document.documentElement.lang = lng
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr'
  }, [])

  return (
    <ErrorBoundary>
      <Seo />
      <Analytics />
      <ScrollReset />
      <div ref={rootRef} className="site-root">
        <SiteEffects rootRef={rootRef} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" className="site-main">
          <PageTransition>
            <Outlet />
          </PageTransition>
          <Footer />
        </main>
      </div>
    </ErrorBoundary>
  )
}

/* Small client-only redirect component for legacy / short slugs. */
function Redirect({ to }: { to: string }) {
  return <Navigate to={to} replace />
}

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true,                 lazy: () => import('./pages/Home').then(m => ({ Component: m.default })) },
      { path: 'new',                 lazy: () => import('./pages/WhatsNew').then(m => ({ Component: m.default })) },
      { path: 'about',               lazy: () => import('./pages/About').then(m => ({ Component: m.default })) },
      { path: 'download',            lazy: () => import('./pages/Download').then(m => ({ Component: m.default })) },
      { path: 'download/android',    lazy: () => import('./pages/PlatformPage').then(m => ({ Component: () => <m.default platform="android" /> })) },
      { path: 'download/ios',        lazy: () => import('./pages/PlatformPage').then(m => ({ Component: () => <m.default platform="ios" /> })) },
      { path: 'download/desktop',    lazy: () => import('./pages/PlatformPage').then(m => ({ Component: () => <m.default platform="desktop" /> })) },
      { path: 'security',            lazy: () => import('./pages/Security').then(m => ({ Component: m.default })) },
      { path: 'verify',              lazy: () => import('./pages/Verify').then(m => ({ Component: m.default })) },
      { path: 'compare',             lazy: () => import('./pages/Compare').then(m => ({ Component: m.default })) },
      { path: 'features',            lazy: () => import('./pages/Features').then(m => ({ Component: m.default })) },
      { path: 'pricing',             lazy: () => import('./pages/Pricing').then(m => ({ Component: m.default })) },
      { path: 'teams',               lazy: () => import('./pages/Teams').then(m => ({ Component: m.default })) },
      { path: 'help',                lazy: () => import('./pages/Help').then(m => ({ Component: m.default })) },
      { path: 'support',             lazy: () => import('./pages/Support').then(m => ({ Component: m.default })) },
      { path: 'contact',             lazy: () => import('./pages/Contact').then(m => ({ Component: m.default })) },
      { path: 'delete-account',      lazy: () => import('./pages/DeleteAccount').then(m => ({ Component: m.default })) },
      { path: 'blog',                lazy: () => import('./pages/BlogIndex').then(m => ({ Component: m.default })) },
      { path: 'blog/:slug',          lazy: () => import('./pages/BlogPost').then(m => ({ Component: m.default })) },

      /* ── Legal — canonical paths MUST match the previously published
           site (referenced by app-store listings & shipped apps) ── */
      { path: 'privacy-policy',      lazy: () => import('./pages/Privacy').then(m => ({ Component: m.default })) },
      { path: 'terms-of-service',    lazy: () => import('./pages/Terms').then(m => ({ Component: m.default })) },
      { path: 'dpa',                 lazy: () => import('./pages/Dpa').then(m => ({ Component: m.default })) },
      /* Google Play Child Safety Standards — ссылка указана в Play Console. */
      { path: 'child-safety',        lazy: () => import('./pages/ChildSafety').then(m => ({ Component: m.default })) },

      /* ── Smart Radio — a separate product of SIA Secretly. Its own section
           under /smart-radio; the Secretly pages above are untouched.
           These URLs are referenced by the Google Play listing. ── */
      { path: 'smart-radio',                lazy: () => import('./pages/smart-radio/SmartRadio').then(m => ({ Component: m.default })) },
      { path: 'smart-radio/privacy-policy', lazy: () => import('./pages/smart-radio/SrPrivacy').then(m => ({ Component: m.default })) },
      { path: 'smart-radio/terms-of-use',   lazy: () => import('./pages/smart-radio/SrTerms').then(m => ({ Component: m.default })) },
      { path: 'smart-radio/content-policy', lazy: () => import('./pages/smart-radio/SrContentPolicy').then(m => ({ Component: m.default })) },
      { path: 'smart-radio/delete-account', lazy: () => import('./pages/smart-radio/SrDeleteAccount').then(m => ({ Component: m.default })) },

      /* ── Backward-compatible redirects from legacy / short slugs.
           Excluded from pre-rendering (see vite.config ssgOptions);
           served via host SPA fallback → client-side redirect. ── */
      { path: 'privacy',                  Component: () => <Redirect to="/privacy-policy" /> },
      { path: 'terms',                    Component: () => <Redirect to="/terms-of-service" /> },
      { path: 'about-us',                 Component: () => <Redirect to="/about" /> },
      { path: 'secretly-for-android',     Component: () => <Redirect to="/download/android" /> },
      { path: 'secretly-for-ios',         Component: () => <Redirect to="/download/ios" /> },
      { path: 'secretly-for-desktop',     Component: () => <Redirect to="/download/desktop" /> },
      { path: 'secretly-huawei-app-gallery', Component: () => <Redirect to="/download" /> },
      { path: 'support-1',                Component: () => <Redirect to="/support" /> },
      { path: '-3',                       Component: () => <Redirect to="/delete-account" /> },
      /* Пожертвования выключены до подключения Donorbox к счёту компании (Paysera). */
      { path: 'donate',                   Component: () => <Redirect to="/" /> },

      { path: '*',                   lazy: () => import('./pages/NotFound').then(m => ({ Component: m.default })) },
    ],
  },
]
