import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ShieldCheck,
  Flashlight,
  Camera,
  LayoutGrid,
  Sun,
  Bell,
  HardDrive,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Brightest Flashlight Launcher | AI Software Studio",
  description:
    "Official Privacy Policy and permission disclosures (LED Flashlight & Default Home Launcher) for Brightest Flashlight Launcher (com.aisoftwarestudio.brightestflashlightlauncher) developed by AI Software Studio.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.brightestflashlightlauncher/privacy-policy",
  },
};

export default function BrightestFlashlightLauncherPrivacyPolicy() {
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
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-sky-600/10 blur-[150px] pointer-events-none" />

      <Header />

      <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-6 sm:mb-8 backdrop-blur-md">
          <Flashlight className="w-4 h-4 text-amber-400" />
          <span>Official Legal Documentation</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-5 sm:p-10 md:p-14 rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-6 sm:pb-8 mb-8">
            <div className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-2 break-all">
              Package ID: com.aisoftwarestudio.brightestflashlightlauncher
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-base sm:text-lg">
              Application: <strong className="text-white">Brightest Flashlight Launcher</strong>
            </p>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Home Screen Label: <strong className="text-slate-200">Brightest Flashlight</strong> (localized automatically across 21 device languages)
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
            <div className="p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200 space-y-2">
              <div className="font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" /> Executive Privacy Guarantee:
              </div>
              <p className="text-sm leading-relaxed text-amber-100">
                <strong>Brightest Flashlight Launcher</strong> is engineered with strict privacy-by-design standards. The application requires no account creation, sign-up, or login. All LED flashlight controls, SOS / strobe modes, screen light tools, and home screen launcher functions operate <strong>100% locally on your device</strong>. We NEVER capture photos or videos from your camera, and we NEVER collect, sell, or upload your list of installed applications or personal usage history to external servers.
              </p>
            </div>

            <p>
              This Privacy Policy describes how <strong className="text-white">Brightest Flashlight Launcher</strong> (&quot;Brightest Flashlight&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles device permissions, launcher functionality, and user privacy. The application is developed and maintained by <strong className="text-white">AI Software Studio</strong>.
            </p>

            {/* Prominent Disclosure: Launcher & Installed Apps + Camera Hardware */}
            <section className="p-5 sm:p-6 rounded-2xl bg-blue-500/10 border border-blue-500/25 space-y-3">
              <h2 className="text-lg sm:text-2xl font-bold text-white flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-blue-400 shrink-0" />
                <span>Prominent Disclosure: Home Launcher &amp; LED Torch Permissions</span>
              </h2>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm text-slate-200">
                <li>
                  <strong>Installed Applications Visibility (<code>QUERY_ALL_PACKAGES</code>):</strong> As an Android Home Screen Launcher, the application must query the list of installed apps on your device strictly to populate your Home Screen, App Drawer, shortcuts, and instant on-device app search. Your installed app inventory is processed <strong>strictly locally in memory</strong> and is <strong>NEVER</strong> transmitted, logged, or shared with external servers or third parties.
                </li>
                <li>
                  <strong>Camera LED Flash Control (<code>CAMERA</code> / <code>CameraManager</code>):</strong> Controlling the rear LED flashlight on Android requires accessing the device&apos;s camera flash hardware via Android&apos;s standard <code>CameraManager.setTorchMode()</code> API. Brightest Flashlight Launcher <strong>NEVER</strong> opens a camera preview, takes photographs, records videos, or accesses your photo gallery.
                </li>
                <li>
                  <strong>Optional Default Launcher Control:</strong> Setting Brightest Flashlight Launcher as your default Home Screen is entirely optional and user-initiated. You may switch back to your original system launcher at any time via <em>Android Settings &gt; Apps &gt; Default apps &gt; Home app</em>.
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
                <li>Personally Identifiable Information (PII) including your name, email address, home address, or phone number</li>
                <li>User account credentials or authentication tokens (no registration is ever required)</li>
                <li>Camera images, video recordings, audio recordings, or media library files</li>
                <li>Your list of installed applications, app usage history, or home screen layout on remote servers</li>
                <li>Contacts, call logs, SMS messages, or personal communications</li>
                <li>Precise GPS coordinates or background location tracking</li>
                <li>Financial, payment card, or banking credentials</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Device Permissions &amp; On-Device Functionality</h2>
              <p>
                Brightest Flashlight Launcher requests only the Android permissions required to deliver fast flashlight controls and clean home screen navigation locally on your device:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Camera className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Camera Flash Hardware (LED Torch)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Used strictly to turn your device&apos;s rear LED flashlight on/off and control strobe/SOS blink frequencies through Android&apos;s <code>CameraManager</code> API. No images or video frames are ever captured or accessed.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <LayoutGrid className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Home Launcher &amp; App Drawer (QUERY_ALL_PACKAGES)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Used exclusively on-device to render your installed apps in the launcher app drawer, open apps on tap, and enable local home screen search. Never uploaded or shared externally.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Sun className="w-4 h-4 text-yellow-400 shrink-0" />
                    <span>Screen Light &amp; Brightness Control</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Temporarily increases display brightness within the app window when using Screen Light or Color Light mode, automatically restoring your normal brightness when you exit.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Bell className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Notifications (POST_NOTIFICATIONS — Optional)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Optionally requested on Android 13 (API 33) and above to provide a quick flashlight toggle in the notification shade or alert you when the LED torch remains active.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 md:col-span-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <HardDrive className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>Local Preferences Storage</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Your launcher shortcuts, preferred flashlight strobe speed, SOS settings, and automatic 21-language localization preferences are saved strictly in the app&apos;s sandboxed local storage on your device and are never synced to remote servers.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Hardware &amp; Strobe Safety Notice:</strong> Extended continuous LED flash usage may generate device warmth as governed by your phone manufacturer&apos;s thermal protection. Strobe/SOS flashing light modes should be used responsibly by individuals sensitive to flashing lights.
                </span>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                Brightest Flashlight Launcher may offer optional premium upgrades (such as ad-free experience or extra launcher themes). All payments are processed directly and exclusively through <strong>Google Play In-App Billing</strong>.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We never receive, handle, or store your credit card or banking information.</li>
                <li>All billing transactions are protected under the <a href="https://policies.google.com/privacy" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li>Subscriptions can be managed or cancelled at any time in <em>Google Play Store &gt; Profile &gt; Payments &amp; Subscriptions &gt; Subscriptions</em>.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising Partners</h2>
              <p>
                To keep core flashlight and launcher tools free for everyone, the application may display advertisements served by Google-certified ad networks, including <strong>Google AdMob</strong>. These ad SDKs may process non-personal, pseudonymous technical identifiers (such as the Google Advertising ID / AAID, device model, OS version, language, and approximate region) to serve, measure, and protect against ad fraud.
              </p>
              <p className="text-sm">
                You can reset or opt out of personalized ads anytime in your Android settings: <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. Learn more at <a href="https://policies.google.com/technologies/partner-sites" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use our services</a>.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Crash Reporting</h2>
              <p>
                We may use industry-standard developer diagnostics (such as Google Firebase Crashlytics and Firebase Analytics) to collect anonymized crash traces and stability telemetry. This technical data contains no personal information and is used solely to resolve hardware torch compatibility issues across Android OEMs and keep the launcher fast and reliable.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                Brightest Flashlight Launcher is a general utility application intended for audiences aged 13 and older. We do not knowingly collect or store personal information from children under 13. If you believe a child has provided personal data to us, please contact us immediately so we can take prompt action.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention &amp; User Rights (GDPR &amp; CCPA)</h2>
              <p>
                Under international privacy frameworks such as the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), you have rights to access, control, and delete your personal data.
              </p>
              <p>
                Because <strong>Brightest Flashlight Launcher does not maintain user accounts or store your launcher settings or installed apps on remote servers</strong>, your preferences remain exclusively on your device. You can delete all locally stored data at any time via <em>Android Settings &gt; Apps &gt; Brightest Flashlight &gt; Clear Storage</em> or by uninstalling the app.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We implement Android security best practices, strict application sandboxing, minimal permission scopes, and encrypted HTTPS/TLS communications for third-party SDKs to safeguard application integrity and user privacy.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">9. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy periodically to reflect new features or evolving regulatory and Google Play requirements. Updates will always be posted on this public URL with an updated &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Contact &amp; Support</h2>
              <p>
                For questions, privacy requests, or technical support regarding Brightest Flashlight Launcher, please contact our team:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-xs sm:text-sm text-slate-300 space-y-1 break-all">
                <div>Application: Brightest Flashlight Launcher (Brightest Flashlight)</div>
                <div>Package ID: com.aisoftwarestudio.brightestflashlightlauncher</div>
                <div>Developer: AI Software Studio</div>
                <div>Support Email: <a href="mailto:support@aisoftwarestudio.co" className="text-amber-400 hover:underline">support@aisoftwarestudio.co</a></div>
                <div>Alternative Email: <a href="mailto:aisoftwaresupport@gmail.com" className="text-amber-400 hover:underline">aisoftwaresupport@gmail.com</a></div>
                <div>Official Portal: <a href="https://aisoftwarestudio.co" className="text-amber-400 hover:underline">https://aisoftwarestudio.co</a></div>
              </div>
            </section>
          </div>

          {/* Footer Back link */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              ← Return to AI Software Studio Home
            </Link>
            <Link href="/com.aisoftwarestudio.brightestflashlightlauncher/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
