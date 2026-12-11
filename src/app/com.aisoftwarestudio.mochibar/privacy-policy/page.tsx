import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ShieldCheck,
  Smile,
  BatteryCharging,
  Accessibility,
  Bell,
  HardDrive,
  Smartphone,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy - MochiBar: Emoji Battery | AI Software Studio",
  description:
    "Official Privacy Policy and Android AccessibilityService API / iOS App Store disclosure for MochiBar: Emoji Battery (com.aisoftwarestudio.mochibar). 100% on-device emoji battery and status bar customization for Android & iOS.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.mochibar/privacy-policy",
  },
};

export default function MochiBarPrivacyPolicy() {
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

      <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-6 sm:mb-8 backdrop-blur-md">
          <Smile className="w-4 h-4 text-amber-400" />
          <span>Official Legal Documentation (Android &amp; iOS)</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-5 sm:p-10 md:p-14 rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-6 sm:pb-8 mb-8">
            <div className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-2 break-all">
              Bundle ID / Application ID: com.aisoftwarestudio.mochibar
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-base sm:text-lg">
              Application: <strong className="text-white">MochiBar: Emoji Battery</strong>
            </p>
            <p className="text-slate-400 text-sm mt-1">
              Published and Operated by <strong className="text-slate-200">AI Software Studio</strong> · <strong className="text-slate-200">Android &amp; iOS</strong>
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-4 text-xs text-slate-500 font-mono">
              <span>Last Updated: {lastUpdated}</span>
              <span>•</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Google Play &amp; App Store Compliant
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
                <strong>MochiBar: Emoji Battery</strong> is built with strict privacy-by-design standards across both Android and iOS. The application requires no account creation, registration, or login. All battery level readings, emoji battery icons, status bar / notch themes, Live Activities / widgets, and optional gesture controls operate <strong>100% locally on your device</strong>. We NEVER collect, read, log, sell, or transmit your screen contents, personal messages, passwords, or private usage history to external servers.
              </p>
            </div>

            <p>
              This Privacy Policy explains how <strong className="text-white">MochiBar: Emoji Battery</strong> (&quot;MochiBar&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles device permissions, system APIs, and user privacy on Android and iOS devices under bundle/application identifier <code className="text-xs bg-white/10 px-1.5 py-0.5 rounded text-amber-300 font-mono">com.aisoftwarestudio.mochibar</code>.
            </p>

            {/* Prominent AccessibilityService API Disclosure (Android / Google Play Mandatory) */}
            <section className="p-5 sm:p-6 rounded-2xl bg-blue-500/10 border border-blue-500/25 space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                <Accessibility className="w-5 h-5 text-blue-400 shrink-0" />
                <span>Prominent Disclosure: Android AccessibilityService API Usage</span>
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                On Android devices, to provide its core functionality as a customizable status bar and emoji battery indicator, <strong>MochiBar: Emoji Battery</strong> optionally requests access to Android&apos;s <code>AccessibilityService</code> API (<code>BIND_ACCESSIBILITY_SERVICE</code>) only after your explicit in-app consent.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm text-slate-200">
                <li>
                  <strong>Purpose of AccessibilityService:</strong> Android restricts standard apps from drawing custom visual elements over the system status bar and notch area. The <code>AccessibilityService</code> API is used strictly to render your customized MochiBar Emoji Battery icon, status bar theme, clock/signal styling, and notch overlay, and to execute optional user-enabled status bar touch gestures (such as Back, Home, Recent Apps, Notification Panel, Quick Settings, Lock Screen, or Screenshot) when you tap or swipe the status bar.
                </li>
                <li>
                  <strong>Zero Personal Data Collection:</strong> We <strong>DO NOT</strong> use the AccessibilityService API to read, collect, capture, log, store, or transmit screen contents, typed text, passwords, payment details, keystrokes, notifications content, or third-party app usage data.
                </li>
                <li>
                  <strong>Zero Unauthorized Modifications:</strong> MochiBar never alters your system settings without consent, never blocks uninstallation, and never performs automated clicks or interactions on your behalf.
                </li>
                <li>
                  <strong>Full User Control:</strong> Enabling Accessibility permission is entirely optional and initiated by you in Android Settings. You may disable or revoke access anytime under <em>Settings &gt; Accessibility &gt; MochiBar: Emoji Battery</em>.
                </li>
              </ul>
            </section>

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Do Not Collect</h2>
              <p>
                We apply strict data minimization in compliance with both the Google Play Developer Distribution Agreement and Apple App Store Review Guidelines. Specifically, MochiBar: Emoji Battery does <strong className="text-white">NOT</strong> collect, harvest, or request:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>Personally Identifiable Information (PII) such as your name, email address, home address, or phone number</li>
                <li>Account credentials, passwords, or social login profiles (no sign-in is required)</li>
                <li>Screen contents, keyboard input, chat messages, emails, or notification message text</li>
                <li>Contacts, call logs, SMS messages, or calendar entries</li>
                <li>Precise GPS location or background location history</li>
                <li>Camera video streams, microphone audio, or private files</li>
                <li>Financial, credit card, or banking credentials</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Platform Permissions &amp; On-Device Functionality (Android &amp; iOS)</h2>
              <p>
                MochiBar: Emoji Battery requests only the minimal operating-system permissions needed to render customizable battery indicators, widgets, and status bar styles locally on your device:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Accessibility className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Android: Accessibility &amp; Overlay</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    <code>BIND_ACCESSIBILITY_SERVICE</code> and <code>SYSTEM_ALERT_WINDOW</code> are used strictly on Android to display your custom MochiBar emoji battery indicator and status bar style while navigating across apps. Zero screen text or user input is read or stored.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Smartphone className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>iOS: Widgets, Live Activities &amp; Dynamic Bar</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    On iOS, MochiBar uses official Apple <code>UIDevice</code> battery APIs, WidgetKit, Live Activities, and App Group local storage to display emoji battery status on your Home Screen, Lock Screen, and Dynamic Island purely on-device.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <BatteryCharging className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Battery State &amp; Charging Telemetry</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Reads standard OS battery broadcasts (Android <code>BatteryManager</code> / iOS <code>UIDevice.batteryLevel</code> &amp; <code>batteryState</code>) 100% locally to update the live emoji expression and charging animations.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Bell className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Notifications &amp; Foreground Service (Optional)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Optionally used for custom full-charge / low-battery alerts and, on Android, a transparent foreground notification keeping your live custom status bar responsive without unexpected OS termination.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 md:col-span-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <HardDrive className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>Local Customization &amp; App Group Storage</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Your selected Mochi emoji packs, status bar colors, typography, notch geometry, and optional custom background images picked from your device are stored strictly inside your device&apos;s sandboxed local storage (Android DataStore / SharedPreferences &amp; iOS UserDefaults / App Group) and are never uploaded to remote servers.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Device Safety Notice:</strong> MochiBar: Emoji Battery is a visual personalization utility using official public Android and iOS APIs. It never modifies system firmware, root/jailbreak files, or hardware battery charging limits.
                </span>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                MochiBar: Emoji Battery may offer optional premium upgrades (such as ad removal, exclusive Mochi emoji sets, animated charging themes, and premium status bar layouts). All payments are processed exclusively through <strong>Google Play In-App Billing</strong> (Android) or <strong>Apple App Store In-App Purchase</strong> (iOS).
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We never receive, access, or store your payment card or bank account details.</li>
                <li>All transactions are governed by the <a href="https://policies.google.com/privacy" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> or <a href="https://www.apple.com/legal/privacy/" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Apple Privacy Policy</a>.</li>
                <li>Manage or cancel subscriptions anytime in <em>Google Play Store &gt; Payments &amp; Subscriptions</em> (Android) or <em>iPhone Settings &gt; [Your Name] &gt; Subscriptions</em> (iOS).</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising &amp; App Tracking Transparency (ATT)</h2>
              <p>
                To offer free customization packs, the application may display advertisements through certified ad partners such as <strong>Google AdMob</strong> and <strong>AppLovin</strong>. These SDKs may process pseudonymous technical identifiers (Android Advertising ID / AAID or, on iOS, IDFA solely if you explicitly grant permission) along with non-personal device metrics (OS version, device model, language, country) for ad delivery and fraud prevention.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300 text-sm">
                <li><strong>iOS App Tracking Transparency (ATT):</strong> On iOS 14.5+, you are asked explicitly via Apple&apos;s system ATT prompt before IDFA is accessed. Declining tracking still preserves full core app functionality. Manage anytime in <em>Settings &gt; Privacy &amp; Security &gt; Tracking</em>.</li>
                <li><strong>Android Ad Controls:</strong> Reset or delete your Advertising ID anytime under <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. Learn more at <a href="https://policies.google.com/technologies/partner-sites" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Google Partner Sites Privacy</a>.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Crash Reporting</h2>
              <p>
                We may use developer diagnostic tools (such as Google Firebase Crashlytics and Firebase Analytics) to collect anonymized crash reports, OS version statistics, and aggregate stability telemetry. This data contains no personally identifiable information and is used strictly to fix status-bar alignment across diverse Android and iOS screen cutouts and improve battery efficiency.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                MochiBar: Emoji Battery is a general utility personalization app intended for users aged 13 and older. We do not knowingly collect personal information from children under 13 (or the applicable age of consent in your jurisdiction). If you believe a child has submitted personal data to us, contact us immediately for prompt removal.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention, Deletion &amp; Privacy Rights (GDPR / CCPA)</h2>
              <p>
                Under GDPR, CCPA, and Apple/Google data-deletion standards, you retain full control over any local preferences on your device. Because <strong>MochiBar: Emoji Battery does not create user accounts or upload your personalization data to cloud servers</strong>, uninstalling the application (or tapping <em>Clear Storage</em> on Android) immediately and permanently erases all stored app preferences.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We adhere to Android and iOS application sandboxing, principle of least privilege for OS permissions, and HTTPS/TLS encryption for all third-party SDK communications.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">9. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect new features or evolving Google Play, Apple App Store, and legal requirements. Any updates are posted directly at this URL with a revised &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Contact &amp; Support</h2>
              <p>
                For privacy inquiries, App Store / Play Console review questions, or user support regarding MochiBar: Emoji Battery:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-xs sm:text-sm text-slate-300 space-y-1 break-all">
                <div>Application: MochiBar: Emoji Battery</div>
                <div>Bundle ID / Application ID: com.aisoftwarestudio.mochibar</div>
                <div>Developer: AI Software Studio</div>
                <div>Platforms: Android &amp; iOS</div>
                <div>Support Email: <a href="mailto:support@aisoftwarestudio.co" className="text-amber-400 hover:underline">support@aisoftwarestudio.co</a></div>
                <div>Alternative Email: <a href="mailto:aisoftwaresupport@gmail.com" className="text-amber-400 hover:underline">aisoftwaresupport@gmail.com</a></div>
                <div>Official Portal: <a href="https://aisoftwarestudio.co" className="text-amber-400 hover:underline">https://aisoftwarestudio.co</a></div>
              </div>
            </section>
          </div>

          {/* Footer Back link */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              ← Return to AI Software Studio Home
            </Link>
            <Link href="/com.aisoftwarestudio.mochibar/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
