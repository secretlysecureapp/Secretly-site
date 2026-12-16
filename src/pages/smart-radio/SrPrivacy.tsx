import { Link } from 'react-router-dom'
import { SrDoc, SR } from './SrShell'

const mail = <a href={`mailto:${SR.email}`}>{SR.email}</a>

export default function SrPrivacy() {
  return (
    <SrDoc title="Smart Radio Privacy Policy" meta="Last updated: December 17, 2026 · Operator: SIA Secretly">
      <div className="sr-box">
        <strong>In short:</strong> you can listen without an account. We use advertising and analytics
        services to keep the app free, we never sell your personal data, and you can delete your
        account and data at any time.
      </div>

      <p>
        This Privacy Policy explains how the Smart Radio mobile application (package{' '}
        <code>{SR.packageId}</code>, the “App”) collects, uses and shares information. It applies only to
        Smart Radio. The Secretly messenger has its own <Link to="/privacy-policy">privacy policy</Link>.
      </p>

      <h2>1. Who is responsible</h2>
      <p>
        <strong>Data controller:</strong> {SR.operator} (Reg. No. {SR.regNo}), {SR.address}.<br />
        <strong>Contact for privacy questions:</strong> {mail}.
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li>
          <strong>Account information (optional).</strong> If you choose to sign in with Google or Apple, we
          receive your name, email address and an account identifier to create and protect your account.
          You can use the App as a guest without signing in.
        </li>
        <li>
          <strong>Device identifiers.</strong> The advertising ID and other device and app instance identifiers,
          used to show and measure ads, for analytics and to prevent fraud.
        </li>
        <li>
          <strong>App activity.</strong> How you use the App — for example stations played, screens viewed and
          features used — to run and improve the App.
        </li>
        <li>
          <strong>Crash and diagnostic data.</strong> Crash logs and performance data to keep the App stable.
        </li>
        <li>
          <strong>Your content in the App.</strong> Favorite stations, folders, listening history, alarm and
          equalizer settings and in-app rewards. On a device without an account they stay on the device; when
          you sign in they are stored with your account so they can sync.
        </li>
        <li>
          <strong>Approximate location derived from your IP address and device settings</strong> (country
          level), used to suggest local stations and to apply regional ad and privacy rules. The App does not
          request access to your precise (GPS) location.
        </li>
        <li>
          <strong>Purchases.</strong> Subscriptions are processed by Google Play. We receive the purchase status
          and a purchase token to unlock PRO — never your card details.
        </li>
      </ul>
      <p>The App does not access your contacts, photos, microphone or camera.</p>

      <h2>3. How and why we use information</h2>
      <table>
        <thead><tr><th>Purpose</th><th>Legal basis (GDPR)</th></tr></thead>
        <tbody>
          <tr><td>Provide the App: play stations, keep favorites, alarms, sync for signed-in users</td><td>Performance of the contract (Art. 6(1)(b))</td></tr>
          <tr><td>Process subscriptions and restore purchases</td><td>Performance of the contract</td></tr>
          <tr><td>Show advertising; personalised ads where you allow them</td><td>Consent where required (Art. 6(1)(a)); otherwise legitimate interest in funding a free App (Art. 6(1)(f))</td></tr>
          <tr><td>Analytics, crash reports, security and fraud prevention</td><td>Legitimate interest in a stable and secure App</td></tr>
          <tr><td>Optional notifications (for example a morning station reminder)</td><td>Your consent — you can turn notifications off at any time</td></tr>
          <tr><td>Keep records required by tax and accounting law</td><td>Legal obligation (Art. 6(1)(c))</td></tr>
        </tbody>
      </table>

      <h2>4. Advertising and your choices</h2>
      <p>
        The free version of the App shows ads provided by Google AdMob and the ad networks that AdMob works
        with (mediation partners listed below). These partners may use your advertising ID and device
        information to select, show and measure ads.
      </p>
      <ul>
        <li>
          In the European Economic Area, the United Kingdom and Switzerland we ask for your consent through
          Google’s consent form before personalised ads are shown. You can change your choice later in the
          App’s settings.
        </li>
        <li>You can reset your advertising ID or opt out of ad personalisation in your device settings (Settings → Google → Ads, or Settings → Privacy → Ads).</li>
        <li>A PRO subscription removes ads.</li>
      </ul>

      <h2>5. Service providers we use</h2>
      <table>
        <thead><tr><th>Provider</th><th>Purpose</th></tr></thead>
        <tbody>
          <tr><td>Google AdMob</td><td>Advertising</td></tr>
          <tr><td>Ad mediation partners: Unity Ads, Pangle, Liftoff Monetize (Vungle), InMobi</td><td>Advertising delivered through AdMob</td></tr>
          <tr><td>Google Firebase: Analytics, Crashlytics, Cloud Messaging, Firestore, Remote Config, Authentication</td><td>Analytics, crash reporting, notifications, storage of signed-in users’ data, app configuration, sign-in</td></tr>
          <tr><td>Google Sign-In, Sign in with Apple</td><td>Optional account sign-in</td></tr>
          <tr><td>Google Play Billing</td><td>Subscriptions and in-app purchases</td></tr>
          <tr><td>Meta (Facebook) App Events</td><td>Measuring installs and the effectiveness of our own advertising campaigns</td></tr>
          <tr><td>Radio Browser (radio-browser.info)</td><td>Public directory of radio stations</td></tr>
          <tr><td>ipapi.co</td><td>Determines your country from your IP address to suggest local stations</td></tr>
        </tbody>
      </table>
      <p>
        Each provider processes data under its own privacy policy. When you play a station, your device
        connects directly to that station’s streaming server, which receives your IP address like any
        website you visit.
      </p>

      <h2>6. Sharing and international transfers</h2>
      <p>
        We share data only with the providers listed above, for the purposes described, and when required by
        law. <strong>We do not sell your personal data.</strong> Some providers process data outside the
        European Economic Area; such transfers rely on the EU Standard Contractual Clauses or an adequacy
        decision, such as the EU–US Data Privacy Framework.
      </p>

      <h2>7. How long we keep data</h2>
      <p>
        Account data is kept while your account exists. When you delete your account, it is removed as
        described on the <Link to="/smart-radio/delete-account">account deletion page</Link>, normally within
        30 days. Analytics and crash data are kept for the retention periods set in Google Firebase (up to 14
        months). Records we must keep under tax or accounting law are kept for the period that law requires.
      </p>

      <h2>8. Your rights</h2>
      <p>
        You have the right to access, correct, delete or export your personal data, to restrict or object to
        processing, and to withdraw consent at any time without affecting earlier processing. To use these
        rights, write to {mail}. You can also complain to a data protection authority — in Latvia, the Data
        State Inspectorate (<a href="https://www.dvi.gov.lv" target="_blank" rel="noopener noreferrer">dvi.gov.lv</a>) —
        or the authority where you live.
      </p>

      <h2>9. Security</h2>
      <p>
        Data is sent over encrypted connections (HTTPS) and stored with Google Cloud. Access to production data
        is limited to the people who need it to run the App.
      </p>

      <h2>10. Children</h2>
      <p>
        The App is a general-audience radio app and is not directed to children under 13 (or under the age of
        digital consent in your country). We do not knowingly collect personal data from children. If you
        believe a child has given us data, contact us and we will delete it.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy. The date at the top shows the latest revision; for significant changes we
        will also notify you in the App.
      </p>

      <h2>12. Contact</h2>
      <p>{SR.operator}, {SR.address} · {mail}</p>
    </SrDoc>
  )
}
