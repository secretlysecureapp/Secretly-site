import { Link } from 'react-router-dom'
import { SrDoc, SR } from './SrShell'

const mail = <a href={`mailto:${SR.email}`}>{SR.email}</a>

export default function SrTerms() {
  return (
    <SrDoc title="Smart Radio Terms of Use" meta="Last updated: December 17, 2026 · Operator: SIA Secretly">
      <p>
        These Terms of Use (“Terms”) are an agreement between you and {SR.operator} (Reg. No. {SR.regNo},{' '}
        {SR.address}; “we”, “us”) and govern your use of the Smart Radio application (package{' '}
        <code>{SR.packageId}</code>, the “App”). By downloading or using the App you accept these Terms.
      </p>

      <h2>1. Licence</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable, revocable licence to use the App for your
        personal, non-commercial purposes in accordance with these Terms and the Google Play terms.
      </p>

      <h2>2. Radio content</h2>
      <p>
        The App is a directory and player for publicly available internet radio streams. We do not host,
        record or rebroadcast audio: when you press play, your device connects directly to the station’s own
        stream. Each station is responsible for its broadcasts and for holding the rights to them. Station
        names and logos belong to their owners. See our{' '}
        <Link to="/smart-radio/content-policy">Content &amp; Copyright Policy</Link>.
      </p>

      <h2>3. Acceptable use</h2>
      <p>
        You agree not to misuse the App, interfere with its operation, try to access it by unauthorised
        means, reverse-engineer it except where the law allows, or use it in breach of any law.
      </p>

      <h2>4. Advertising</h2>
      <p>The free version of the App is supported by advertising.</p>

      <h2>5. PRO subscription</h2>
      <ul>
        <li>PRO removes ads. It is offered as a monthly or a yearly subscription; the yearly plan may start with a free trial.</li>
        <li>Subscriptions are sold through Google Play and renew automatically at the end of each period unless you cancel at least 24 hours before renewal. The price is shown in your currency before you confirm.</li>
        <li>If you do not cancel a free trial before it ends, the paid subscription starts automatically.</li>
        <li>You can manage or cancel your subscription in Google Play → Payments &amp; subscriptions. Uninstalling the App does not cancel it.</li>
        <li>Refunds are handled by Google Play under its refund policy. This does not limit your statutory consumer rights.</li>
      </ul>

      <h2>6. Accounts</h2>
      <p>
        Signing in with Google or Apple is optional and lets you sync favorites and purchases. You are
        responsible for activity under your account. You can delete your account at any time — see{' '}
        <Link to="/smart-radio/delete-account">Delete your account</Link>.
      </p>

      <h2>7. Availability and disclaimer</h2>
      <p>
        Stations are run by third parties and may change, stop or become unavailable at any time. The App is
        provided “as is” and “as available”. To the extent permitted by law, we give no warranty that every
        station will always work or that the App will be error-free.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for indirect or consequential damages arising from
        your use of the App. Nothing in these Terms limits liability that cannot be limited by law, including
        your rights as a consumer.
      </p>

      <h2>9. Termination</h2>
      <p>
        You can stop using the App at any time. We may suspend or end access if you seriously breach these
        Terms.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may update these Terms. The date above shows the latest version; for significant changes we will
        notify you in the App. Continuing to use the App after a change means you accept the updated Terms.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These Terms are governed by the laws of the Republic of Latvia. If you are a consumer, you also keep the
        protection of the mandatory laws of the country where you live and may bring a claim there.
      </p>

      <h2>12. Contact</h2>
      <p>{SR.operator}, {SR.address} · {mail}</p>
    </SrDoc>
  )
}
