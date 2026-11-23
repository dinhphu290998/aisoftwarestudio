import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Clock, Activity, Bell, CheckCircle2, Lock, Smartphone, HardDrive, BarChart3, EyeOff } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Screen Time: App Usage | AI Software Studio",
  description: "Official Privacy Policy for Screen Time: App Usage (com.aisoftwarestudio.screentime) developed by AI Software Studio. 100% on-device digital wellbeing, app usage statistics, and screen time management.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.screentime/privacy-policy",
  },
};

export default function ScreenTimePrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 flex flex-col font-sans relative overflow-hidden">
      {/* Cinematic Ambient Background Elements */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />
      
      <Header />

      <div className="flex-1 w-full max-w-4xl mx-auto px-6 pt-36 pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md">
          <Clock className="w-4 h-4 text-indigo-400" />
          <span>Official Legal Documentation</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-8 md:p-14 rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-8 mb-8">
            <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider mb-2">
              Package ID: com.aisoftwarestudio.screentime
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-lg">
              Application: <strong className="text-white">Screen Time: App Usage Tracker</strong>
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
            <div className="p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 space-y-2">
              <div className="font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400" /> Executive Privacy Guarantee:
              </div>
              <p className="text-sm leading-relaxed text-indigo-100">
                <strong>Screen Time: App Usage Tracker</strong> is engineered with a strict <strong>100% on-device privacy guarantee</strong>. The application does not require user accounts, email registration, or logins. All application usage durations, unlock frequencies, screen time statistics, and habit insights are computed and stored <strong>locally on your personal device</strong>. We NEVER monitor your keystrokes, messages, or content inside other apps, and we NEVER transmit, monetize, sell, or upload your app usage data to external servers or third parties.
              </p>
            </div>

            <p>
              This Privacy Policy explains how <strong className="text-white">Screen Time: App Usage Tracker</strong> (&quot;Screen Time&quot;, &quot;App Usage&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles your data, permissions, and device information. This application is published and managed by <strong className="text-white">AI Software Studio</strong>.
            </p>

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Do Not Collect</h2>
              <p>In accordance with the Google Play Developer Distribution Agreement and user data privacy standards, our application does <strong className="text-white">NOT</strong> collect, read, or transmit:</p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>Personal Identifiable Information (PII) such as full names, email addresses, phone numbers, or billing addresses</li>
                <li>User credentials, passwords, or authentication profiles (no registration required)</li>
                <li>Content displayed or entered within other applications (e.g. personal messages, browsing history, photos, searches, or text input)</li>
                <li>Keystrokes, text inputs, or accessibility content</li>
                <li>Personal contacts, phone call records, or SMS logs</li>
                <li>GPS coordinates, cellular tower data, or precise geographical tracking</li>
                <li>Microphone or camera recordings</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Device Permissions &amp; Usage Access</h2>
              <p>
                To help you understand and manage your digital habits, Screen Time requests specific system permissions with your explicit consent:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Activity className="w-4 h-4 text-indigo-400" />
                    <span>Usage Access (PACKAGE_USAGE_STATS)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Required to query Android&apos;s native <code>UsageStatsManager</code>. This permission is used exclusively to calculate how much total time you spend in various applications, how many times you unlock your device, and how frequently apps are launched. All calculations occur strictly on your device.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Bell className="w-4 h-4 text-blue-400" />
                    <span>Notifications (POST_NOTIFICATIONS)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Used on Android 13+ to provide gentle reminders when you reach a self-imposed screen time goal, app usage limit, or to deliver your optional daily/weekly digital wellbeing summary.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Smartphone className="w-4 h-4 text-purple-400" />
                    <span>Display Over Other Apps (SYSTEM_ALERT_WINDOW)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Optional permission utilized only if you enable the Focus Mode or App Lock/Limit feature. When an app reaches your designated daily usage limit, this displays an overlay reminder to help you stay focused.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <HardDrive className="w-4 h-4 text-emerald-400" />
                    <span>Local Data Storage</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    All historical screen time charts, usage trends, and customizable limit preferences are stored inside the app&apos;s isolated private SQLite database on your device. No cloud synchronization or off-device backup is performed without your explicit action.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-400 space-y-1">
                <p>
                  <strong className="text-slate-200">Zero Content Inspection:</strong> Screen Time only receives high-level metadata from Android (such as package names and timestamp intervals). We cannot see, read, intercept, or record what you are doing, viewing, or typing inside any application.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                Screen Time may offer optional premium features (such as ad-free experience, unlimited app limits, or extended historical analytics). All financial transactions are managed and processed securely through <strong>Google Play In-App Billing</strong>.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We do not receive, store, or process your credit card numbers or bank account details.</li>
                <li>All payment processing is handled in compliance with the <a href="https://policies.google.com/privacy" className="text-indigo-400 hover:text-indigo-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li>You can manage or cancel your subscription anytime via Google Play Store &gt; Payments &amp; Subscriptions.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising Partners</h2>
              <p>
                To support free accessibility of our digital wellbeing features, the app may display advertisements served by certified advertising partners, including <strong>Google AdMob</strong>. These advertising providers may collect non-sensitive technical identifiers (such as the Google Advertising ID / AAID, device type, OS version, and coarse network locale) to deliver and measure ad performance.
              </p>
              <p className="text-sm">
                Ad networks are never given access to your detailed app usage history or screen time logs. You can reset or delete your advertising identifier at any time via Android Settings: <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. To learn more, review <a href="https://policies.google.com/technologies/partner-sites" className="text-indigo-400 hover:text-indigo-300 underline" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps</a>.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Anonymous Crash Reports</h2>
              <p>
                We may use industry-standard developer diagnostics (such as Google Firebase Crashlytics) to collect aggregated, anonymous crash reports and stack traces. This information contains no personal data or usage content and is used solely to resolve stability issues, fix bugs, and ensure smooth performance across various Android devices.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                Screen Time: App Usage Tracker is designed for general audiences and individuals seeking to improve their personal digital wellbeing. We do not knowingly solicit or collect personal information from children under the age of 13. If you believe a child has provided personal information to us, please reach out via our contact email and we will promptly remove it.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention &amp; User Rights (GDPR &amp; CCPA)</h2>
              <p>
                Under modern privacy laws including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), you have the right to access, rectify, and delete your personal data.
              </p>
              <p>
                Because <strong>Screen Time stores zero usage logs on external servers</strong>, you retain complete sovereignty over your data. You can erase all recorded usage stats at any time within the application settings, by clearing the app&apos;s storage via Android Settings, or by uninstalling the app.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We implement robust security practices, including Android application sandboxing and encrypted local databases, to safeguard your on-device analytics from unauthorized external access.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">9. Changes to This Privacy Policy</h2>
              <p>
                We may periodically update this policy to reflect new features or regulatory updates. Any changes will be published directly on this webpage with a revised &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Contact &amp; Developer Information</h2>
              <p>
                If you have any questions, feedback, or inquiries regarding this Privacy Policy or your data privacy in Screen Time, please reach out to us:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-sm text-slate-300 space-y-1">
                <div>Application: Screen Time: App Usage Tracker</div>
                <div>Package ID: com.aisoftwarestudio.screentime</div>
                <div>Developer: AI Software Studio</div>
                <div>Support Email: <a href="mailto:support@aisoftwarestudio.co" className="text-indigo-400 hover:underline">support@aisoftwarestudio.co</a></div>
                <div>Alternative Email: <a href="mailto:aisoftwaresupport@gmail.com" className="text-indigo-400 hover:underline">aisoftwaresupport@gmail.com</a></div>
                <div>Official Portal: <a href="https://aisoftwarestudio.co" className="text-indigo-400 hover:underline">https://aisoftwarestudio.co</a></div>
              </div>
            </section>
          </div>

          {/* Footer Back link */}
          <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              ← Return to AI Software Studio Home
            </Link>
            <Link href="/com.aisoftwarestudio.screentime/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
