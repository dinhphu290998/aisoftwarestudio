import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ShieldCheck,
  Zap,
  BatteryCharging,
  Bell,
  Cpu,
  HardDrive,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Charging Power | AI Software Studio",
  description:
    "Official Privacy Policy for Charging Power (com.aisoftwarestudio.chargingpower) developed by AI Software Studio. 100% on-device charging wattage (W), amperage (mA), voltage (V), and battery health monitoring.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.chargingpower/privacy-policy",
  },
};

export default function ChargingPowerPrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 flex flex-col font-sans relative overflow-hidden">
      {/* Cinematic Ambient Background Elements */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none" />

      <Header />

      <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-6 sm:mb-8 backdrop-blur-md">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span>Official Legal Documentation</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-5 sm:p-10 md:p-14 rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-6 sm:pb-8 mb-8">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2 break-all">
              Package ID: com.aisoftwarestudio.chargingpower
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-base sm:text-lg">
              Application: <strong className="text-white">Charging Power</strong>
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

          <div className="space-y-8 leading-relaxed text-slate-400 text-sm sm:text-base">
            {/* Quick Summary Callout */}
            <div className="p-5 sm:p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 space-y-2">
              <div className="font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" /> Executive Privacy Guarantee:
              </div>
              <p className="text-sm leading-relaxed text-emerald-100">
                <strong>Charging Power</strong> is engineered with strict privacy-by-design standards. The application requires no account creation, registration, or login. All real-time charging power measurements (W), electrical current readings (mA), voltage telemetry (V), battery temperature monitoring, and charging speed diagnostics operate <strong>100% locally on your device</strong>. We NEVER collect, transmit, sell, or store your private device data, hardware identifiers, or personal charging history on external servers.
              </p>
            </div>

            <p>
              This Privacy Policy describes how <strong className="text-white">Charging Power</strong> (&quot;Charging Power&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles device information, system permissions, and user privacy. The application is developed and maintained by <strong className="text-white">AI Software Studio</strong>.
            </p>

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Do Not Collect</h2>
              <p>
                We practice complete data minimization in compliance with the Google Play Developer Distribution Agreement. Specifically, our application does <strong className="text-white">NOT</strong> collect, harvest, or request:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>Personally Identifiable Information (PII) including your name, email address, home address, or telephone number</li>
                <li>User account credentials or login profiles (no sign-up is ever required)</li>
                <li>Contacts, call logs, SMS messages, or chat communications</li>
                <li>Precise GPS coordinates, cellular location data, or Wi-Fi network scanning</li>
                <li>Camera photos, video captures, microphone recordings, or personal files</li>
                <li>Financial, credit card, or banking credentials</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Device Permissions &amp; On-Device Battery Diagnostics</h2>
              <p>
                To deliver accurate real-time wattage, amperage, and battery health diagnostics, Charging Power interfaces with standard Android hardware telemetry APIs exclusively on your device:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <BatteryCharging className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Battery &amp; Power Telemetry (BatteryManager)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Reads standard Android <code>BatteryManager</code> system properties and broadcasts (charging/discharging current in mA, estimated wattage in W, voltage in mV, battery temperature, health status, level percentage, and power source: AC, USB, or Wireless) 100% locally to measure real-time charging performance.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Bell className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Notifications (POST_NOTIFICATIONS — Optional)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Optionally requested on Android 13 (API 33) and above to alert you when your battery reaches full charge, hits a custom charge threshold (e.g., 80%), exceeds a safe temperature threshold, or when the charger is unplugged.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Cpu className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>Foreground Service (Active Charging Monitor)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    If enabled by you to track live charging wattage curves or display a live status notification while the screen is off, a transparent ongoing notification is displayed. No background location, camera, or microphone access is ever involved.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <HardDrive className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Local Session &amp; Preference Storage</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Your recorded charging history logs, temperature units (°C/°F), and alarm preferences are stored strictly inside the app&apos;s sandboxed local storage (SQLite / SharedPreferences) on your device and are never uploaded to external servers.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Hardware Safety Notice:</strong> Charging Power is an informational diagnostic and monitoring utility. It does not alter kernel parameters, override thermal throttling protections, or modify hardware charging voltage/current limits negotiated by your phone and certified charger.
                </span>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                Charging Power may offer optional premium features (such as ad-free experience or extended charging history analytics). All transactions are processed securely and exclusively through <strong>Google Play In-App Billing</strong>.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We never receive, handle, or store your payment card or financial credentials.</li>
                <li>All billing transactions are protected by the <a href="https://policies.google.com/privacy" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li>Subscriptions can be managed or cancelled anytime via <em>Google Play Store &gt; Profile &gt; Payments &amp; Subscriptions &gt; Subscriptions</em>.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising Partners</h2>
              <p>
                To keep core charging diagnostic features free for all users, the application may display advertisements served by Google-certified ad networks, including <strong>Google AdMob</strong>. Advertising SDKs may process non-personal, pseudonymous identifiers (such as the Google Advertising ID / AAID, device model, OS version, language, and approximate region) to deliver, measure, and prevent fraud on advertisements.
              </p>
              <p className="text-sm">
                You can reset or opt out of personalized advertisements at any time in your Android settings: <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. Learn more at <a href="https://policies.google.com/technologies/partner-sites" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use our services</a>.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Crash Reporting</h2>
              <p>
                We may use standard developer diagnostic tools (such as Google Firebase Crashlytics and Firebase Analytics) to collect anonymized crash reports, stack traces, and app stability telemetry. This technical data contains no personally identifiable information and is used solely to fix sensor-reading discrepancies across Android device manufacturers and improve performance.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                Charging Power is a general hardware utility application intended for audiences aged 13 and older. We do not knowingly collect or store personal information from children under 13. If you believe a child has submitted personal data to us, please contact us immediately so we can promptly address it.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention &amp; User Rights (GDPR &amp; CCPA)</h2>
              <p>
                Under international privacy regulations including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), you have rights to access, control, and delete your personal data.
              </p>
              <p>
                Because <strong>Charging Power does not maintain user accounts or upload charging logs to external servers</strong>, your diagnostic records remain strictly on your device. You can erase all locally stored data at any time via <em>Android Settings &gt; Apps &gt; Charging Power &gt; Clear Storage</em> or by uninstalling the application.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We apply standard Android security best practices, application sandboxing, minimal permission scopes, and encrypted HTTPS/TLS communications for third-party SDKs to protect application integrity and user privacy.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">9. Changes to This Privacy Policy</h2>
              <p>
                We may periodically update this Privacy Policy to reflect feature improvements or changes in Google Play and regulatory requirements. All updates will be published directly at this URL with an updated &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Contact &amp; Support</h2>
              <p>
                For questions, privacy inquiries, or technical support regarding Charging Power, please contact our team:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-xs sm:text-sm text-slate-300 space-y-1 break-all">
                <div>Application: Charging Power</div>
                <div>Package ID: com.aisoftwarestudio.chargingpower</div>
                <div>Developer: AI Software Studio</div>
                <div>Support Email: <a href="mailto:support@aisoftwarestudio.co" className="text-emerald-400 hover:underline">support@aisoftwarestudio.co</a></div>
                <div>Alternative Email: <a href="mailto:aisoftwaresupport@gmail.com" className="text-emerald-400 hover:underline">aisoftwaresupport@gmail.com</a></div>
                <div>Official Portal: <a href="https://aisoftwarestudio.co" className="text-emerald-400 hover:underline">https://aisoftwarestudio.co</a></div>
              </div>
            </section>
          </div>

          {/* Footer Back link */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              ← Return to AI Software Studio Home
            </Link>
            <Link href="/com.aisoftwarestudio.chargingpower/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
