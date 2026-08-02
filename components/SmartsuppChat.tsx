/**
 * Smartsupp live chat — integration placeholder (intentionally inactive).
 *
 * The store already has a Smartsupp account. No chat widget or tracking code
 * is loaded yet, by request — this component renders nothing so the site stays
 * clean and fast.
 *
 * To connect it later:
 *   1. Add your key to NEXT_PUBLIC_SMARTSUPP_KEY (see .env.example).
 *   2. Paste the official Smartsupp loader snippet from your dashboard into a
 *      <Script id="smartsupp-loader" strategy="afterInteractive"> block here
 *      (import Script from "next/script"). The afterInteractive strategy keeps
 *      it off the critical path so Core Web Vitals are unaffected.
 */
export default function SmartsuppChat() {
  return null;
}
