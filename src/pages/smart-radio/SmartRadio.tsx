import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import SrShell, { SR } from './SrShell'
import { PlayStore, Check } from '../../components/v2/icons'

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Smart Radio',
  operatingSystem: 'Android',
  applicationCategory: 'MusicApplication',
  description:
    'Free internet radio for Android: live stations from around the world, by country and genre, with favorites, alarm clock, sleep timer, equalizer and a home-screen widget.',
  url: 'https://www.secretlyapp.com/smart-radio',
  image: 'https://www.secretlyapp.com/smart-radio/icon-512.png',
  installUrl: SR.playUrl,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': 'https://www.secretlyapp.com/#organization' },
}

/* Minimal line icons in the site's style (stroke = currentColor). */
const s = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
const Ic = {
  globe: <svg {...s}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></svg>,
  pin: <svg {...s}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
  heart: <svg {...s}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z" /></svg>,
  alarm: <svg {...s}><circle cx="12" cy="13" r="7.5" /><path d="M12 9.5V13l2.5 1.8M4.5 4.5 2.5 6.5M19.5 4.5l2 2" /></svg>,
  eq: <svg {...s}><path d="M5 20v-6M5 10V4M12 20v-9M12 7V4M19 20v-4M19 12V4M3 14h4M10 7h4M17 16h4" /></svg>,
  widget: <svg {...s}><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="18" height="8" rx="2" /></svg>,
}

const FEATURES = [
  { ic: Ic.globe, t: 'Stations from all over the world', d: 'Browse live internet radio by country and by genre — news, talk, rock, jazz, classical, electronic and much more.' },
  { ic: Ic.pin, t: 'Local radio, one tap away', d: 'The stations of your own country come first, so the radio you already know is always at hand.' },
  { ic: Ic.heart, t: 'Favorites and history', d: 'Star the stations you love, keep them in folders and get back to what you listened to recently.' },
  { ic: Ic.alarm, t: 'Alarm clock and sleep timer', d: 'Wake up to your favorite station and fall asleep to it — the timer turns the radio off for you.' },
  { ic: Ic.eq, t: 'Equalizer', d: 'Tune the sound with presets, and keep a preset per station so every station sounds right.' },
  { ic: Ic.widget, t: 'Home-screen widget', d: 'See what is playing and control playback right from the home screen, the lock screen and notifications.' },
]

export default function SmartRadio() {
  return (
    <SrShell>
      <Head>
        <script type="application/ld+json">{JSON.stringify(STRUCTURED_DATA)}</script>
      </Head>

      {/* ── Hero ── */}
      <section className="sr-hero">
        <div className="container sr-hero__grid">
          <div>
            <p className="sr-kicker"><span className="sr-kicker__dot" />Live radio · Android</p>
            <h1 className="sr-title">The world’s radio, <em>in your pocket.</em></h1>
            <p className="sr-lead">
              Smart Radio is a free Android app for listening to live internet radio.
              Find stations by country or genre, keep your favorites close, wake up to music
              and fall asleep to it — all in one clean, dark player.
            </p>
            <div className="sr-cta">
              <a className="sr-play" href={SR.playUrl} target="_blank" rel="noopener noreferrer">
                <PlayStore size={26} />
                <span><small>Get it on</small>Google Play</span>
              </a>
              <Link to="/smart-radio/privacy-policy" className="btn-line">Privacy policy</Link>
            </div>
            <p className="sr-note">Free with ads · optional PRO subscription removes ads · Android 7.0 or newer</p>
          </div>

          <div className="sr-stage" aria-hidden="true">
            <div className="sr-stage__glow" />
            <div className="sr-device">
              <div className="sr-screen">
                <div className="sr-screen__top">
                  <span className="sr-live">LIVE</span>
                  <span className="sr-chip">320 kbps</span>
                </div>
                <div className="sr-cover"><img src="/smart-radio/icon.webp" alt="" width={128} height={128} /></div>
                <div className="sr-station">Morning Jazz FM</div>
                <div className="sr-track">Now playing · Blue in Green</div>
                <div className="sr-eq">
                  {[0.1, 0.5, 0.25, 0.8, 0.35, 0.6, 0.15, 0.7, 0.45, 0.3, 0.9, 0.2, 0.55, 0.4].map((d, i) => (
                    <i key={i} style={{ animationDelay: `-${d}s` }} />
                  ))}
                </div>
                <div className="sr-controls">
                  <b><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg></b>
                  <b className="sr-main"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="2" /><rect x="13.8" y="5" width="4.2" height="14" rx="2" /></svg></b>
                  <b><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg></b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="sr-sec">
        <div className="container">
          <div className="sr-sec__head">
            <p className="sr-label">What’s inside</p>
            <h2 className="sr-h2">Everything a radio needs. Nothing it doesn’t.</h2>
            <p>Press play and the station starts. Smart Radio keeps playing in the background while you use other apps or lock the screen.</p>
          </div>
          <div className="sr-grid">
            {FEATURES.map((f) => (
              <article key={f.t} className="sr-card">
                <div className="sr-card__ic">{f.ic}</div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRO ── */}
      <section className="sr-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sr-pro">
            <div>
              <p className="sr-label">Smart Radio PRO</p>
              <h2 className="sr-h2">Listen without ads.</h2>
              <ul>
                {['No banners, no full-screen ads', 'Monthly or yearly plan — the yearly plan starts with a free trial', 'Cancel any time in Google Play'].map((x) => (
                  <li key={x}><Check size={16} />{x}</li>
                ))}
              </ul>
            </div>
            <p className="sr-pro__side">
              Subscriptions are sold and renewed by Google Play. Prices are shown in the app in your
              local currency before you confirm. You can manage or cancel a subscription in
              Google Play → Payments &amp; subscriptions.
            </p>
          </div>
        </div>
      </section>

      {/* ── Info & legal ── */}
      <section className="sr-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sr-sec__head">
            <p className="sr-label">Information</p>
            <h2 className="sr-h2">Policies and support</h2>
            <p>
              Smart Radio is developed by {SR.operator} (Latvia). Questions, feedback and station requests:{' '}
              <a href={`mailto:${SR.email}`} style={{ color: '#ffb36b' }}>{SR.email}</a>.
            </p>
          </div>
          <div className="sr-links">
            <Link className="sr-link" to="/smart-radio/privacy-policy"><b>Privacy Policy</b><span>What data the app uses and why</span></Link>
            <Link className="sr-link" to="/smart-radio/terms-of-use"><b>Terms of Use</b><span>The rules for using the app</span></Link>
            <Link className="sr-link" to="/smart-radio/content-policy"><b>Content &amp; Copyright</b><span>For stations and rights holders</span></Link>
            <Link className="sr-link" to="/smart-radio/delete-account"><b>Delete account</b><span>Remove your account and data</span></Link>
          </div>
        </div>
      </section>
    </SrShell>
  )
}
