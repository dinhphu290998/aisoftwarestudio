import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Zap, BatteryCharging, Bell, CheckCircle2, Cpu, HardDrive } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Fast Charge Checker | AI Software Studio",
  description: "Official Privacy Policy for Fast Charge Checker (com.aisoftwarestudio.fastchargechecker) developed by AI Software Studio. 100% on-device battery charging diagnostics and speed monitoring.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.fastchargechecker/privacy-policy",
  },
};

export default function FastChargeCheckerPrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 flex flex-col font-sans relative overflow-hidden">
      {/* Cinematic Ambient Background Elements */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-600/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />
      
      <Header />

      <div className="flex-1 w-full max-w-4xl mx-auto px-6 pt-36 pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span>Official Legal Documentation</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-8 md:p-14 rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-8 mb-8">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
              Package ID: com.aisoftwarestudio.fastchargechecker
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-lg">
              Application: <strong className="text-white">Fast Charge Checker</strong>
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
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 space-y-2">
              <div className="font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" /> Executive Privacy Guarantee:
              </div>
              <p className="text-sm leading-relaxed text-emerald-100">
                <strong>Fast Charge Checker</strong> is built with strict privacy-by-design principles. The application does not require account creation, registration, or logins. All battery diagnostics, charging current measurements (mA), wattage calculations (W), voltage readings (V), temperature monitoring, and charging protocol checks are executed <strong>100% locally on your device</strong>. We NEVER collect, transmit, sell, or store your private data, hardware identifiers, or personal usage logs on external servers.
              </p>
            </div>

            <p>
              This Privacy Policy describes how <strong className="text-white">Fast Charge Checker</strong> (&quot;Fast Charge Checker&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles device information, system permissions, and user privacy. The application is developed and maintained by <strong className="text-white">AI Software Studio</strong>.
            </p>

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Do Not Collect</h2>
              <p>We practice complete data minimization in accordance with the Google Play Developer Distribution Agreement. Specifically, our application does <strong className="text-white">NOT</strong> collect or request:</p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>Personally Identifiable Information (PII) including your name, email address, home address, or telephone number</li>
                <li>Account credentials or authentication tokens (no login or profile is ever required)</li>
                <li>Device address books, contacts, or call history</li>
                <li>SMS or chat communications</li>
                <li>GPS coordinates, cellular location data, or Wi-Fi network scanning</li>
                <li>Personal media, camera captures, audio recordings, or document files</li>
                <li>Financial, payment card, or banking details</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Device Permissions &amp; Hardware Diagnostics</h2>
              <p>
                To provide accurate charging speed metrics and battery health analysis, Fast Charge Checker interfaces with standard Android system hardware sensors through documented operating system APIs. Each permission and system interface is used exclusively for on-device analysis:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <BatteryCharging className="w-4 h-4 text-emerald-400" />
                    <span>Battery Status &amp; Charging Metrics</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Reads standard Android <code>BatteryManager</code> broadcasts and properties (current amperage in mA, voltage in mV, battery temperature, battery level percentage, and charge type: USB, AC, or Wireless) to display real-time charging speed and detect fast charging protocols (e.g. Quick Charge, Power Delivery).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Bell className="w-4 h-4 text-blue-400" />
                    <span>Notifications (POST_NOTIFICATIONS)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Optionally requested on Android 13 (API 33) and above to alert you when your battery finishes charging, reaches a custom health threshold (e.g., 80%), or when the charger is disconnected. You can disable alerts at any time.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Cpu className="w-4 h-4 text-purple-400" />
                    <span>Foreground Service (Charging Session)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    If enabled by the user to record an active charging curve while the screen is off, a transparent foreground notification is shown indicating active monitoring. No background location or background mic/camera access is ever involved.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <HardDrive className="w-4 h-4 text-amber-400" />
                    <span>Local Session Storage</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Historic charging sessions and user preference settings are stored strictly in the application&apos;s sandboxed local SQLite/Shared Preferences storage. This data is never synchronized with external servers.
                  </p>
                </div>
              </div>

              <p className="text-sm">
                <strong>Hardware Safety Notice:</strong> Fast Charge Checker is an informational diagnostic measurement tool. It does not alter your device&apos;s kernel settings, thermal throttling boundaries, or internal hardware charging power limits. All physical power negotiation is strictly managed by your device manufacturer and certified charger hardware.
              </p>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                Fast Charge Checker may offer optional premium features (such as removing advertisements or unlocking advanced charging historical graphs). All transactions are processed directly through <strong>Google Play In-App Billing</strong>.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We never receive, handle, or store your credit card or financial credentials.</li>
                <li>All purchase verification is governed securely by the <a href="https://policies.google.com/privacy" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li>Subscriptions can be managed or cancelled anytime through your Google Play account settings under Subscriptions.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising Partners</h2>
              <p>
                To provide core diagnostic features free of charge, the application may display advertisements served by Google-certified advertising networks, including <strong>Google AdMob</strong>. These services may process non-personal, pseudonymous identifiers (such as the Google Advertising ID / AAID, device model, operating system version, and general network characteristics) to display and optimize ads.
              </p>
              <p className="text-sm">
                You can reset or opt out of personalized advertisements at any time through your Android settings: <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. To understand how Google uses data from apps, please visit <a href="https://policies.google.com/technologies/partner-sites" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use our services</a>.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Crash Reporting</h2>
              <p>
                We may use industry-standard developer diagnostics (such as Google Firebase Crashlytics) to capture anonymous crash reports, stack traces, and performance stability metrics. This information contains no personal data and is used solely to identify technical bugs, resolve battery calculation anomalies across different phone manufacturers, and ensure high app stability.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                Fast Charge Checker is a general utility application intended for audiences aged 13 and older. We do not knowingly solicit, collect, or store personal information from children under 13. If you have reason to believe that a child has provided us with personal information, please contact us immediately, and we will take prompt remedial steps.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention &amp; User Rights (GDPR &amp; CCPA)</h2>
              <p>
                Under privacy frameworks such as the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), users possess rights regarding the access, deletion, and portability of their personal data.
              </p>
              <p>
                Because <strong>Fast Charge Checker does not maintain personal user accounts or transmit diagnostic records to external servers</strong>, your data remains solely within your device. You can erase all locally stored charging logs and preferences at any time by clearing the application&apos;s storage via Android Settings or by uninstalling the app.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We employ standard Android security controls, sandboxing isolation, and modern cryptographic practices to protect the application and ensure local data integrity against unauthorized tampering.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">9. Changes to This Privacy Policy</h2>
              <p>
                We may periodically update this Privacy Policy to reflect enhancements in application functionality or changes in regulatory standards. Any modifications will be posted directly to this public URL with an updated revision date.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Contact &amp; Support</h2>
              <p>
                For questions, technical support, or privacy inquiries regarding Fast Charge Checker, please contact our support team:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-sm text-slate-300 space-y-1">
                <div>Application: Fast Charge Checker</div>
                <div>Package ID: com.aisoftwarestudio.fastchargechecker</div>
                <div>Developer: AI Software Studio</div>
                <div>Support Email: <a href="mailto:support@aisoftwarestudio.co" className="text-emerald-400 hover:underline">support@aisoftwarestudio.co</a></div>
                <div>Alternative Email: <a href="mailto:aisoftwaresupport@gmail.com" className="text-emerald-400 hover:underline">aisoftwaresupport@gmail.com</a></div>
                <div>Official Portal: <a href="https://aisoftwarestudio.co" className="text-emerald-400 hover:underline">https://aisoftwarestudio.co</a></div>
              </div>
            </section>
          </div>

          {/* Footer Back link */}
          <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              ← Return to AI Software Studio Home
            </Link>
            <Link href="/com.aisoftwarestudio.fastchargechecker/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
