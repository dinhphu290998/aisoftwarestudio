import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ShieldCheck,
  Smile,
  BatteryCharging,
  Accessibility,
  Layers,
  Bell,
  HardDrive,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Emoji Battery: Status Bar Icon | AI Software Studio",
  description:
    "Official Privacy Policy and AccessibilityService API disclosure for Emoji Battery: Status Bar Icon (com.aisoftwarestudio.emojibattery) developed by AI Software Studio. 100% on-device status bar customization and battery indicator.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.emojibattery/privacy-policy",
  },
};

export default function EmojiBatteryPrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 flex flex-col font-sans relative overflow-hidden">
      {/* Cinematic Ambient Background Elements */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-amber-500/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-pink-600/10 blur-[150px] pointer-events-none" />

      <Header />

      <div className="flex-1 w-full max-w-4xl mx-auto px-6 pt-36 pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md">
          <Smile className="w-4 h-4 text-amber-400" />
          <span>Official Legal Documentation</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-8 md:p-14 rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-8 mb-8">
            <div className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-2">
              Package ID: com.aisoftwarestudio.emojibattery
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-lg">
              Application: <strong className="text-white">Emoji Battery: Status Bar Icon</strong>
            </p>
            <p className="text-slate-400 text-sm mt-1">
              Published and Operated by <strong className="text-slate-200">AI Software Studio</strong>
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-500 font-mono">
              <span>Last Updated: {lastUpdated}</span>
              <span>•</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Google Play Policy Compliant
              </span>
            </div>
          </div>

          <div className="space-y-8 leading-relaxed text-slate-400 text-base">
            {/* Quick Summary Callout */}
            <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200 space-y-2">
              <div className="font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" /> Executive Privacy Guarantee:
              </div>
              <p className="text-sm leading-relaxed text-amber-100">
                <strong>Emoji Battery: Status Bar Icon</strong> is engineered with privacy-by-design principles. The application requires no account creation, registration, or login. All battery level monitoring, emoji battery icon styling, status bar customization, notch themes, and optional quick gesture shortcuts operate <strong>100% locally on your device</strong>. We NEVER collect, read, transmit, sell, or store your screen content, personal messages, passwords, or private usage data on external servers.
              </p>
            </div>

            <p>
              This Privacy Policy explains how <strong className="text-white">Emoji Battery: Status Bar Icon</strong> (&quot;Emoji Battery&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles device permissions, system interfaces, and user privacy. The application is developed and maintained by <strong className="text-white">AI Software Studio</strong>.
            </p>

            {/* Prominent AccessibilityService API Disclosure (Google Play Mandatory) */}
            <section className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/25 space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                <Accessibility className="w-5 h-5 text-blue-400" />
                <span>Prominent Disclosure: AccessibilityService API Usage</span>
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                To deliver its core functionality as a custom status bar and emoji battery indicator, <strong>Emoji Battery: Status Bar Icon</strong> requests access to Android&apos;s <code>AccessibilityService</code> API (<code>BIND_ACCESSIBILITY_SERVICE</code>) with your explicit consent.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm text-slate-200">
                <li>
                  <strong>Why we use AccessibilityService:</strong> Android restricts standard apps from drawing custom visual elements over the system status bar and notch area. The <code>AccessibilityService</code> API is used strictly to render your chosen Emoji Battery icon, custom status bar theme, time/signal styling, and notch overlay, as well as to perform optional user-enabled status bar touch gestures (such as Back, Home, Recent Apps, Notification Panel, Quick Settings, Lock Screen, or Screenshot) when you tap or swipe the status bar.
                </li>
                <li>
                  <strong>Zero Data Collection via Accessibility:</strong> We <strong>DO NOT</strong> use the AccessibilityService API to read, collect, log, store, or share any personal or sensitive user data, on-screen text, passwords, payment details, keystrokes, notifications content, or third-party app activity.
                </li>
                <li>
                  <strong>Zero Unauthorized Actions:</strong> The application never changes your device settings without your permission, never prevents you from disabling or uninstalling the app, and never performs automated clicks or interactions on your behalf.
                </li>
                <li>
                  <strong>Full User Control:</strong> Enabling Accessibility permission is completely optional and explicitly initiated by you inside Android Settings. You may disable or revoke this permission at any time under <em>Settings &gt; Accessibility &gt; Emoji Battery: Status Bar Icon</em>.
                </li>
              </ul>
            </section>

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Do Not Collect</h2>
              <p>
                We practice strict data minimization in compliance with the Google Play Developer Distribution Agreement. Specifically, our application does <strong className="text-white">NOT</strong> collect, harvest, or request:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>Personally Identifiable Information (PII) such as your name, email address, home address, or phone number</li>
                <li>Account credentials, passwords, or authentication profiles (no login is required)</li>
                <li>Screen contents, text typed on your keyboard, chat messages, or notification text</li>
                <li>Contacts, call logs, or SMS messages</li>
                <li>Precise GPS location or background location history</li>
                <li>Camera photos, audio recordings, or private documents</li>
                <li>Financial, credit card, or banking credentials</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Device Permissions &amp; On-Device Functionality</h2>
              <p>
                Emoji Battery: Status Bar Icon requests only the specific Android permissions necessary to render customizable battery indicators and status bar overlays locally on your device:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Accessibility className="w-4 h-4 text-blue-400" />
                    <span>Accessibility Service (BIND_ACCESSIBILITY_SERVICE)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Used strictly to display the custom Emoji Battery and status bar overlay over the system status bar/notch region and execute optional user-triggered status bar gestures. No personal or screen data is ever accessed or transmitted.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Layers className="w-4 h-4 text-pink-400" />
                    <span>Display Over Other Apps (SYSTEM_ALERT_WINDOW)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Used to render your custom emoji battery icon, status bar background, and optional charging animation consistently while you navigate across apps.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <BatteryCharging className="w-4 h-4 text-emerald-400" />
                    <span>Battery State &amp; Charging Status</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Reads standard Android <code>BatteryManager</code> system broadcasts (battery percentage, charging state, power source, and temperature) 100% locally to update the live emoji expression and battery percentage display.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Bell className="w-4 h-4 text-amber-400" />
                    <span>Notifications (POST_NOTIFICATIONS) &amp; Foreground Service</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Optionally requested on Android 13+ to show low/full battery alerts and maintain a persistent, transparent notification so Android keeps your live custom status bar running smoothly without unexpected termination.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 md:col-span-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <HardDrive className="w-4 h-4 text-purple-400" />
                    <span>Local Customization Storage</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Your chosen emoji icon pack, status bar colors, font sizes, notch layout, and gesture preferences are saved strictly in the app&apos;s sandboxed local storage (SharedPreferences / DataStore) on your device and are never synced to remote servers.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Device Safety Notice:</strong> Emoji Battery: Status Bar Icon is a purely visual status bar customization tool. It does not modify system ROM files, root partitions, kernel settings, or hardware battery charging limits.
                </span>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                Emoji Battery: Status Bar Icon may offer optional premium upgrades (such as removing advertisements or unlocking exclusive emoji packs, status bar themes, and charging animations). All transactions are processed exclusively through <strong>Google Play In-App Billing</strong>.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We never receive, process, or store your payment card or financial credentials.</li>
                <li>All billing data is securely handled under the <a href="https://policies.google.com/privacy" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li>Subscriptions can be managed or cancelled at any time via <em>Google Play Store &gt; Profile &gt; Payments &amp; Subscriptions &gt; Subscriptions</em>.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising Partners</h2>
              <p>
                To keep core customization features free for everyone, the application may display advertisements served by Google-certified ad networks, including <strong>Google AdMob</strong>. Advertising SDKs may process non-personal, pseudonymous technical signals (such as the Google Advertising ID / AAID, device model, OS version, language, and approximate country/region) to deliver, measure, and prevent fraud on advertisements.
              </p>
              <p className="text-sm">
                You can reset or delete your Advertising ID at any time in your Android device settings: <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. For further details, visit <a href="https://policies.google.com/technologies/partner-sites" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use our services</a>.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Crash Reporting</h2>
              <p>
                We may use standard developer diagnostic tools (such as Google Firebase Crashlytics and Firebase Analytics) to collect anonymized crash logs, stack traces, and aggregate app stability metrics. This technical telemetry contains no personally identifiable data and is used solely to fix layout bugs across diverse Android screen notches and improve battery efficiency.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                Emoji Battery: Status Bar Icon is a general personalization utility intended for users aged 13 and older. We do not knowingly collect or store personal information from children under 13. If you believe a child has submitted personal data to us, please contact us immediately so we can promptly address the issue.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention &amp; User Rights (GDPR &amp; CCPA)</h2>
              <p>
                Under international privacy laws including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), you have the right to access, control, and delete your personal data.
              </p>
              <p>
                Because <strong>Emoji Battery: Status Bar Icon does not create user accounts or upload your customization data to external servers</strong>, all app settings remain strictly on your device. You can erase all locally stored preferences instantly via <em>Android Settings &gt; Apps &gt; Emoji Battery &gt; Clear Storage</em> or by uninstalling the application.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We follow Android security best practices, application sandboxing, minimal permission scopes, and encrypted transport protocols (HTTPS/TLS) for third-party SDK communications to safeguard application integrity and user privacy.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">9. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy periodically to reflect new app features or changes in Google Play and regulatory requirements. Any revisions will be published directly on this URL with an updated &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Contact &amp; Support</h2>
              <p>
                If you have any questions, privacy inquiries, or support requests regarding Emoji Battery: Status Bar Icon, please reach out to our team:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-sm text-slate-300 space-y-1">
                <div>Application: Emoji Battery: Status Bar Icon</div>
                <div>Package ID: com.aisoftwarestudio.emojibattery</div>
                <div>Developer: AI Software Studio</div>
                <div>Support Email: <a href="mailto:support@aisoftwarestudio.co" className="text-amber-400 hover:underline">support@aisoftwarestudio.co</a></div>
                <div>Alternative Email: <a href="mailto:aisoftwaresupport@gmail.com" className="text-amber-400 hover:underline">aisoftwaresupport@gmail.com</a></div>
                <div>Official Portal: <a href="https://aisoftwarestudio.co" className="text-amber-400 hover:underline">https://aisoftwarestudio.co</a></div>
              </div>
            </section>
          </div>

          {/* Footer Back link */}
          <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              ← Return to AI Software Studio Home
            </Link>
            <Link href="/com.aisoftwarestudio.emojibattery/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
