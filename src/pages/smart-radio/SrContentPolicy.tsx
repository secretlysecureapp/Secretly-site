import { SrDoc, SR } from './SrShell'

const SUBJECT = encodeURIComponent('Smart Radio — station removal request')

export default function SrContentPolicy() {
  return (
    <SrDoc title="Content & Copyright Policy" meta="Last updated: December 17, 2026 · Smart Radio by SIA Secretly">
      <p>
        Smart Radio is a directory and player for publicly available internet radio streams. We do not host,
        store, record, rebroadcast or transcode audio. When you press play, the App connects your device
        directly to the station’s own public stream — the way a radio receiver tunes into a broadcast.
      </p>

      <h2>1. Where stations come from</h2>
      <p>
        Station links and details come from public internet radio directories, such as the community-run{' '}
        <a href="https://www.radio-browser.info" target="_blank" rel="noopener noreferrer">radio-browser.info</a>,
        and from stream addresses that stations publish for listeners.
      </p>

      <h2>2. Ownership and responsibility</h2>
      <ul>
        <li>Each station is responsible for what it broadcasts and for holding the licences that broadcasting requires.</li>
        <li>We do not claim ownership of any station’s audio, name, trademark or logo. They belong to their owners and are shown only so that listeners can recognise the station.</li>
        <li>Smart Radio is not affiliated with or endorsed by the stations it lists, unless stated otherwise.</li>
      </ul>

      <h2>3. Removal and copyright requests</h2>
      <p>
        If you are a station, a rights holder or their authorised representative and want a stream, name or
        logo removed or corrected, send a request to{' '}
        <a href={`mailto:${SR.email}?subject=${SUBJECT}`}>{SR.email}</a> with:
      </p>
      <ol className="sr-steps">
        <li>The station name(s) and, if you have them, the stream address(es).</li>
        <li>Your name, organisation and role (owner, rights holder or authorised agent).</li>
        <li>A statement that you believe in good faith the listing is unauthorised or infringing.</li>
        <li>Your contact details and, where relevant, proof that you may act for the rights holder.</li>
      </ol>
      <p>
        We review valid requests and, where appropriate, remove the listing within 5 business days. You can
        also report a station from inside the App.
      </p>

      <h2>4. Stations that prefer not to be listed</h2>
      <p>We honour opt-out requests: a station that does not want to appear in Smart Radio is removed on request.</p>

      <h2>5. No warranty</h2>
      <p>
        Streams are provided by third parties and may change or stop at any time. We are not responsible for
        the availability or content of third-party streams.
      </p>

      <h2>6. Contact</h2>
      <p>{SR.operator}, {SR.address} · <a href={`mailto:${SR.email}`}>{SR.email}</a></p>
    </SrDoc>
  )
}
