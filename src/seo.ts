/* ════════════════════════════════════════════════════════════════
   PER-PAGE SEO METADATA — single source of truth
   ────────────────────────────────────────────────────────────────
   Every route gets a UNIQUE <title>, meta description and a
   self-referencing <link rel="canonical">. Rendered once in the
   app shell (see components/Seo.tsx) from the current pathname, so
   each statically pre-rendered page ships correct, unique metadata.

   Titles: ~50–60 chars. Descriptions: ~140–160 chars. English is the
   canonical, indexable copy (pre-render runs in the default locale).
   ════════════════════════════════════════════════════════════════ */

export const SITE_ORIGIN = 'https://www.secretlyapp.com'
export const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`

export interface SeoEntry {
  title: string
  description: string
}

/* Keyed by canonical pathname (no trailing slash, '/' for home). */
export const SEO_BY_PATH: Record<string, SeoEntry> = {
  '/': {
    title: 'Secretly — Private Messaging Without Phone Numbers or Email',
    description:
      'Secretly is an end-to-end encrypted messenger with no phone number, no email, no ads, and no trackers. Private chats, calls, and file sharing on your phone and computer.',
  },
  '/new': {
    title: 'What’s New in Secretly 1.9 — A New Look, Everywhere',
    description:
      'Secretly 1.9: liquid glass, a new home screen, rethought messages, emoji that fill the screen, animated profiles, a redesigned call screen and a photo editor.',
  },
  '/download': {
    title: 'Download Secretly — Android, iOS, Windows and macOS',
    description:
      'Get Secretly free on Android, iPhone, iPad, Windows and macOS. No phone number or email required — just a private Secretly ID to start.',
  },
  '/download/android': {
    title: 'Download Secretly for Android',
    description:
      'Install Secretly for Android from Google Play. Private, end-to-end encrypted messaging with no phone number or email required.',
  },
  '/download/ios': {
    title: 'Download Secretly for iPhone & iPad',
    description:
      'Install Secretly for iPhone and iPad from the App Store. End-to-end encrypted chats, files, and one-to-one calls with no phone number or email.',
  },
  '/download/desktop': {
    title: 'Secretly for Windows and macOS — free download',
    description:
      'Secretly for Windows and macOS: end-to-end encrypted chats, files and one-to-one calls on a bigger screen. Create an account right on the computer, restore from a recovery kit, or link a phone you already use.',
  },
  '/security': {
    title: 'Secretly Security — End-to-End Encryption',
    description:
      'How Secretly protects you: end-to-end encryption built on the Double Ratchet, a server that can’t read your messages, no phone number or email, and open-source code.',
  },
  '/dpa': {
    title: 'Data Processing Agreement — Secretly Teams',
    description:
      'Our GDPR Article 28 agreement for organisations: what we process, the sub-processors, security measures, breach notification and deletion — written around the fact that end-to-end encryption means we cannot read message content.',
  },
  '/child-safety': {
    title: 'Child Safety Standards — Secretly',
    description:
      'Secretly: Secure Messenger strictly prohibits child sexual abuse and exploitation (CSAE) and CSAM. How to report, what we do with reports, and our child safety point of contact.',
  },
  '/verify': {
    title: 'Verify a Secretly Build — Checksums & Reproducing',
    description:
      'Rebuild Secretly from source with the pinned toolchains, and check the SHA-256 of what we upload to the stores — including an honest account of what store distribution makes impossible to verify.',
  },
  '/compare': {
    title: 'Secretly vs Signal, Threema, Session, Telegram & WhatsApp',
    description:
      'An honest comparison of Secretly with Signal, Threema, Session, Telegram and WhatsApp — sign-up without a phone number, encryption, calls, open source, audits, desktop and pricing, checked in September 2026.',
  },
  '/features': {
    title: 'Secretly Features — Everything It Does',
    description:
      'Every Secretly feature: end-to-end encrypted chats, video notes, voice transcription, calls, deep customization, app lock with Face ID, scheduled messages, and more.',
  },
  '/pricing': {
    title: 'Secretly Pricing — Free, Premium & Teams',
    description:
      'Secretly is free for private, encrypted messaging. Premium adds 1 GB files, larger group calls, voice-message transcription and customization; Teams is for organizations. Security is always free.',
  },
  '/teams': {
    title: 'Secretly for Teams — Secure Business Messaging',
    description:
      'Encrypted communication for legal, healthcare, finance, and journalism teams. Group admin roles today, organization-wide controls in pilot — no ad-funded apps.',
  },
  '/about': {
    title: 'About Secretly — Privacy Is a Right, Not a Luxury',
    description:
      'Secretly is built by engineers and privacy advocates. Learn about our mission to make secure communication without personal identifiers available to everyone.',
  },
  '/blog': {
    title: 'Secretly Blog — Privacy & Security Notes',
    description:
      'Plain-language writing from the Secretly team on private messaging, end-to-end encryption, disappearing messages, and staying private online.',
  },
  '/help': {
    title: 'Secretly Help & FAQ',
    description:
      'Answers to common questions about Secretly — getting started, adding contacts, encryption, disappearing messages, calls, desktop, backup, and recovery.',
  },
  '/support': {
    title: 'Secretly Support',
    description:
      'Get help with Secretly: recover access with your recovery kit, restore a previous purchase, report a problem, or contact our support team.',
  },
  '/contact': {
    title: 'Contact Secretly',
    description:
      'Get in touch with the Secretly team. General support, security reports, and business inquiries — we are here to help.',
  },
  '/donate': {
    title: 'Donate to Secretly — Keep Privacy Free',
    description:
      'Support privacy that everyone can use. Your donation keeps Secretly free, independent, and free of ads, trackers, and surveillance.',
  },
  '/delete-account': {
    title: 'Delete Your Secretly Account',
    description:
      'How to delete your Secretly account: one step in Settings removes your ID, keys, profile and backups from our servers. Inactive accounts are deleted automatically.',
  },
  '/privacy-policy': {
    title: 'Secretly Privacy Policy',
    description:
      'What Secretly never collects, what is technically processed to deliver messages, and your rights under GDPR.',
  },
  '/smart-radio': {
    title: 'Smart Radio — Free Live Internet Radio for Android',
    description:
      'Smart Radio by SIA Secretly: live radio stations from around the world by country and genre, with favorites, alarm clock, sleep timer, equalizer and a widget.',
  },
  '/smart-radio/privacy-policy': {
    title: 'Smart Radio Privacy Policy',
    description:
      'What data the Smart Radio app uses, why, which services process it, and how to exercise your rights under GDPR. Operated by SIA Secretly, Latvia.',
  },
  '/smart-radio/terms-of-use': {
    title: 'Smart Radio Terms of Use',
    description:
      'The terms for using the Smart Radio app, including the PRO subscription sold through Google Play, radio content and your consumer rights.',
  },
  '/smart-radio/content-policy': {
    title: 'Smart Radio Content & Copyright Policy',
    description:
      'How Smart Radio lists public internet radio streams and how stations and rights holders can request removal or correction of a listing.',
  },
  '/smart-radio/delete-account': {
    title: 'Delete Your Smart Radio Account',
    description:
      'How to delete your Smart Radio account and data — in the app or by email — what is deleted, what is kept and how long it takes.',
  },
  '/terms-of-service': {
    title: 'Secretly Terms of Service',
    description:
      'The terms governing your use of Secretly, including subscriptions, acceptable use, and the agreement between you and SIA Secretly.',
  },
}

const DEFAULT_SEO: SeoEntry = {
  title: 'Secretly — Private Messaging Without Phone Numbers or Email',
  description:
    'Secretly is an end-to-end encrypted messenger with no phone number, no email, no ads, and no trackers.',
}

export interface ResolvedSeo extends SeoEntry {
  canonical: string
  indexable: boolean
}

/** Normalise a pathname to its canonical form (strip trailing slash). */
function canonicalPath(pathname: string): string {
  if (pathname === '/' || pathname === '') return '/'
  return pathname.replace(/\/+$/, '')
}

/** Resolve SEO metadata + canonical URL for a given route pathname. */
export function getSeo(pathname: string): ResolvedSeo {
  const path = canonicalPath(pathname)
  const entry = SEO_BY_PATH[path]
  const canonical = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`
  return {
    ...(entry ?? DEFAULT_SEO),
    canonical,
    // Unknown / not-found routes are not indexable.
    indexable: Boolean(entry),
  }
}

/** All canonical, indexable paths — used to keep the sitemap in sync. */
export const INDEXABLE_PATHS = Object.keys(SEO_BY_PATH)
