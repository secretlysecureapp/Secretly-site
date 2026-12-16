import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SITE } from '../../config'

const THREAT = `${SITE.github}/blob/main/docs/THREAT_MODEL.md`

export default function Footer() {
  const { t } = useTranslation()
  const L = (k: string) => t(`v2.footer.links.${k}`)
  return (
    <footer className="ftr">
      <div className="wrap stack" style={{ gap: 48 }}>
        <div className="ftr__grid">
          <div className="ftr__brand">
            <Link to="/" className="ftr__logo"><img src="/site/appicon.webp" alt="" width={30} height={30} /><span>Secretly</span></Link>
            <p className="ftr__tag">{t('v2.footer.tag')}</p>
          </div>
          <nav className="ftr__col" aria-label={t('v2.footer.product')}>
            <div className="ftr__head">{t('v2.footer.product')}</div>
            <Link to="/new">{L('new')}</Link>
            <Link to="/features">{L('features')}</Link>
            <Link to="/download">{L('download')}</Link>
            <Link to="/pricing">{L('pricing')}</Link>
            <Link to="/compare">{L('compare')}</Link>
          </nav>
          <nav className="ftr__col" aria-label={t('v2.footer.trust')}>
            <div className="ftr__head">{t('v2.footer.trust')}</div>
            <Link to="/security">{L('security')}</Link>
            <a href={THREAT} target="_blank" rel="noopener noreferrer">{L('threat')}</a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">{L('source')}</a>
            <Link to="/verify">{L('verify')}</Link>
          </nav>
          <nav className="ftr__col" aria-label={t('v2.footer.company')}>
            <div className="ftr__head">{t('v2.footer.company')}</div>
            <Link to="/about">{L('about')}</Link>
            <Link to="/blog">{L('blog')}</Link>
            <Link to="/teams">{L('teams')}</Link>
            <Link to="/contact">{L('contact')}</Link>
            <Link to="/help">{L('help')}</Link>
            <Link to="/support">{L('support')}</Link>
            {/* Second product of SIA Secretly — brand name, not translated. */}
            <Link to="/smart-radio">Smart Radio</Link>
          </nav>
          <nav className="ftr__col" aria-label={t('v2.footer.legal')}>
            <div className="ftr__head">{t('v2.footer.legal')}</div>
            <Link to="/privacy-policy">{L('privacy')}</Link>
            <Link to="/terms-of-service">{L('terms')}</Link>
            <Link to="/dpa">{L('dpa')}</Link>
            <Link to="/child-safety">{L('childSafety')}</Link>
            <Link to="/delete-account">{L('deleteAccount')}</Link>
          </nav>
        </div>

        <div className="ftr__bar">
          {/* Не «All rights reserved»: код мессенджера выпущен под AGPL-3.0. */}
          <div className="stack" style={{ gap: 6 }}>
            <span>
              © 2026 Yurii Arkhanhelskyi (this site, MIT) · Messenger source code © 2025–2026 Yurii Arkhanhelskyi,{' '}
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--faint)' }}>AGPL-3.0</a>
            </span>
            {/* Реквизиты на каждой странице — требование директивы об электронной коммерции. */}
            <span className="ftr__legal">
              SIA Secretly · Reg. No. 40203722244 · Pāvila Rozīša iela 1–13, Valmiera, LV-4201, Latvia ·{' '}
              <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
            </span>
          </div>
          <div className="ftr__social">
            <a href={SITE.social.x} target="_blank" rel="noopener noreferrer">X</a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
