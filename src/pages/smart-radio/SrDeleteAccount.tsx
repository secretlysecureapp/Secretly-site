import { SrDoc, SR } from './SrShell'

const SUBJECT = encodeURIComponent('Delete my Smart Radio account')

export default function SrDeleteAccount() {
  return (
    <SrDoc title="Delete your Smart Radio account" meta={`Smart Radio (${SR.packageId}) · developed by ${SR.operator}`}>
      <p>
        This page explains how to delete your Smart Radio account and the data associated with it. If you
        never signed in, there is no account on our side: favorites and history live only on your device and
        are removed when you uninstall the App or clear its data.
      </p>

      <h2>Option A — in the app</h2>
      <ol className="sr-steps">
        <li>Open Smart Radio and sign in to the account you want to delete.</li>
        <li>Tap the Settings icon (⚙) at the top of the home screen.</li>
        <li>Choose <strong>Delete account</strong>.</li>
        <li>Confirm. The account and its data are deleted.</li>
      </ol>

      <h2>Option B — by email</h2>
      <p>
        If you no longer have the App, email{' '}
        <a href={`mailto:${SR.email}?subject=${SUBJECT}`}>{SR.email}</a> with the subject “Delete my Smart Radio
        account”. Write from — or mention — the email address of the Google or Apple account you used to sign in,
        so that we can find the account. We may ask you to confirm the request.
      </p>

      <h2>What is deleted</h2>
      <table>
        <tbody>
          <tr>
            <th>Deleted</th>
            <td>Your sign-in account, profile, favorite stations and folders, listening history, in-app coins and rewards, and notification tokens.</td>
          </tr>
          <tr>
            <th>Kept</th>
            <td>
              Purchase and transaction records we must keep under tax and accounting law, for the period that law
              requires; anonymous statistics that can no longer be linked to you.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>How long it takes</h2>
      <p>Deletion in the App is immediate for your account; copies in backups are removed within 30 days.</p>

      <div className="sr-box">
        <strong>Subscriptions are not cancelled by deleting the account.</strong> Cancel PRO in Google Play →
        Payments &amp; subscriptions, otherwise Google Play will keep renewing it.
      </div>
    </SrDoc>
  )
}
