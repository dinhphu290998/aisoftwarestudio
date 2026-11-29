import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShieldCheck, BookOpen, Compass, Clock, MapPin, Bell, CheckCircle2, Moon, Volume2, HardDrive } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Quran Daily: Prayer Times | AI Software Studio",
  description: "Official Privacy Policy for Quran Daily: Prayer Times (com.aisoftwarestudio.qurandaily) developed by AI Software Studio. 100% on-device prayer times, Holy Quran reading, and Qibla direction with full privacy compliance.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.qurandaily/privacy-policy",
  },
};

export default function QuranDailyPrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 flex flex-col font-sans relative overflow-hidden">
      {/* Cinematic Ambient Background Elements */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-600/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-amber-600/10 blur-[150px] pointer-events-none" />
      
      <Header />

      <div className="flex-1 w-full max-w-4xl mx-auto px-6 pt-36 pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span>Official Legal Documentation</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-8 md:p-14 rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-8 mb-8">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
              Package ID: com.aisoftwarestudio.qurandaily
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-lg">
              Application: <strong className="text-white">Quran Daily: Prayer Times</strong>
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
                <strong>Quran Daily: Prayer Times</strong> is designed with absolute reverence for user privacy. The application does not require personal registration, email signup, or accounts. All prayer times calculations (Fajr, Dhuhr, Asr, Maghrib, Isha) and Qibla compass orientation are performed <strong>100% locally on your device</strong>. We NEVER upload, sell, share, or store your GPS location coordinates or personal reading logs on external servers.
              </p>
            </div>

            <p>
              This Privacy Policy explains how <strong className="text-white">Quran Daily: Prayer Times</strong> (&quot;Quran Daily&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles device information, system permissions, and user privacy. The application is developed and maintained by <strong className="text-white">AI Software Studio</strong>.
            </p>

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Do Not Collect</h2>
              <p>In accordance with Google Play Developer Policies and data minimization standards, our application does <strong className="text-white">NOT</strong> collect or harvest:</p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>Personally Identifiable Information (PII) including your full name, email address, physical address, or phone number</li>
                <li>Account credentials, passwords, or authentication profiles (no registration is required)</li>
                <li>Personal contacts, address book entries, or call records</li>
                <li>SMS messages or personal communications</li>
                <li>Camera images, microphone recordings, or private personal documents</li>
                <li>Financial, bank account, or credit card details</li>
                <li>Historical location tracking traces or background travel history</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Device Permissions &amp; Technical Usage</h2>
              <p>
                To provide precise Islamic prayer schedules, accurate Qibla compass alignment, audio Azan call-to-prayer notifications, and Holy Quran recitations, Quran Daily requests specific Android system permissions with your explicit consent:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>Location Permission (Prayer Times &amp; Qibla)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Used strictly on your device to obtain local latitude and longitude coordinates. This is required to calculate accurate astronomical prayer times (based on solar angle) and the exact geometric direction to the Holy Kaaba in Mecca for the Qibla compass. <strong>Your location is computed 100% locally and is NEVER uploaded, tracked in the background, or transmitted to any server.</strong> Users may also choose manual city selection without enabling GPS.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Compass className="w-4 h-4 text-amber-400" />
                    <span>Geomagnetic Sensor / Compass</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Interfaces directly with your device&apos;s magnetometer/compass sensor to rotate the Qibla pointer in real time toward the Kaaba. Sensor data remains strictly in your device&apos;s temporary memory and is never logged or stored.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Bell className="w-4 h-4 text-blue-400" />
                    <span>Notifications &amp; Exact Alarms</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Utilized on Android 13+ (POST_NOTIFICATIONS) and standard alarm scheduling to deliver timely Azan audio alerts, prayer reminders, and optional daily verse notifications according to your custom preferences.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <HardDrive className="w-4 h-4 text-purple-400" />
                    <span>Local Data &amp; Offline Audio Storage</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Stores your Quran reading bookmarks, last-read Ayah, favorite Surahs, chosen prayer calculation methods, and downloaded Quran audio recitations strictly within the app&apos;s sandboxed local storage on your device.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-400 space-y-1">
                <p>
                  <strong className="text-slate-200">Manual City Alternative:</strong> If you prefer not to grant location permissions, you can manually select your city and country from our built-in offline database. The application will compute all prayer times locally without accessing device GPS sensors.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                Quran Daily may offer optional premium features (such as an ad-free Quran reading experience, premium Quran reciters, or custom Azan audio packs). All financial transactions are processed securely through <strong>Google Play In-App Billing</strong>.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We do not receive, store, or process your credit card numbers or banking credentials.</li>
                <li>All purchase handling is governed securely by the <a href="https://policies.google.com/privacy" className="text-emerald-400 hover:text-emerald-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li>You can manage or cancel your subscription at any time through your Google Play Store account settings.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising Partners</h2>
              <p>
                To maintain the free availability of Holy Quran text, translations, and prayer calculation features, the application may display advertisements served by Google-certified advertising networks, including <strong>Google AdMob</strong>. These services may process non-personal, pseudonymous identifiers (such as the Google Advertising ID / AAID, device model, and OS version) to display and optimize appropriate advertisements.
              </p>
              <p className="text-sm">
                Advertising networks are never given access to your Quran reading history, bookmarks, or prayer notes. You can reset or delete your advertising identifier at any time via Android Settings: <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. For more information, please review <a href="https://policies.google.com/technologies/partner-sites" className="text-emerald-400 hover:text-emerald-300 underline" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps</a>.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Anonymous Crash Reports</h2>
              <p>
                We may use industry-standard developer diagnostics (such as Google Firebase Crashlytics) to collect aggregated, anonymous crash reports and stack traces. This information contains no personal data and is used solely to resolve stability issues, fix bugs in solar calculation formulas across diverse timezones, and ensure smooth performance across various Android devices.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                Quran Daily: Prayer Times is a general religious and educational application suitable for users of all ages. We do not knowingly solicit, collect, or store personal information from children under the age of 13. If you believe a child has provided us with personal information, please contact us immediately and we will promptly remove it.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention &amp; User Rights (GDPR &amp; CCPA)</h2>
              <p>
                Under modern privacy frameworks such as the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), users possess rights regarding the access, correction, and deletion of personal data.
              </p>
              <p>
                Because <strong>Quran Daily does not maintain personal user accounts or transmit reading logs to external servers</strong>, your data remains solely within your device. You can clear your reading history, bookmarks, and preferences at any time by clearing application data in Android Settings or by uninstalling the app.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We apply standard Android application sandboxing, encrypted local preferences storage, and modern security protocols to ensure that your local app configurations and downloaded Quran recitations remain secure against unauthorized access.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">9. Changes to This Privacy Policy</h2>
              <p>
                We may periodically update this Privacy Policy to reflect updates in application functionality or changes in regulatory standards. Any modifications will be posted directly to this public webpage with a revised &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Contact &amp; Support</h2>
              <p>
                For questions, feedback, or inquiries regarding this Privacy Policy or your data protection in Quran Daily, please reach out to our dedicated support team:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-sm text-slate-300 space-y-1">
                <div>Application: Quran Daily: Prayer Times</div>
                <div>Package ID: com.aisoftwarestudio.qurandaily</div>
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
            <Link href="/com.aisoftwarestudio.qurandaily/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
