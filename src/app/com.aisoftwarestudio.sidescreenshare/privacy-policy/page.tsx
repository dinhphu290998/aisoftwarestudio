import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Cast, Tv, Wifi, CheckCircle2, Lock, Smartphone, HardDrive, Monitor, Volume2, GitBranch, Code2 } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Side Screen Share | AI Software Studio",
  description: "Official Privacy Policy for Side Screen Share (com.aisoftwarestudio.sidescreenshare) developed by AI Software Studio. Real-time screen mirroring, local casting, and secondary display streaming with 100% on-device privacy guarantee.",
  alternates: {
    canonical: "https://aisoftwarestudio.co/com.aisoftwarestudio.sidescreenshare/privacy-policy",
  },
};

export default function SideScreenSharePrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 flex flex-col font-sans relative overflow-hidden">
      {/* Cinematic Ambient Background Elements */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />
      
      <Header />

      <div className="flex-1 w-full max-w-4xl mx-auto px-6 pt-36 pb-32 relative z-10 flex flex-col items-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md">
          <Cast className="w-4 h-4 text-cyan-400" />
          <span>Official Legal Documentation</span>
        </div>

        <div className="w-full bg-[#0a0a0a]/85 p-8 md:p-14 rounded-[2rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="border-b border-white/10 pb-8 mb-8">
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
              Package ID: com.aisoftwarestudio.sidescreenshare
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-lg">
              Application: <strong className="text-white">Side Screen Share</strong>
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
            <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 space-y-2">
              <div className="font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" /> Executive Privacy Guarantee:
              </div>
              <p className="text-sm leading-relaxed text-cyan-100">
                <strong>Side Screen Share</strong> is committed to total user privacy. The application requires no account registration, login, or personal profile. All screen mirroring, casting, and secondary display streaming occur <strong>locally between your devices via point-to-point (P2P) local Wi-Fi or LAN connection</strong>. We NEVER record, inspect, transmit, sell, or store your live screen content, audio streams, or personal files on remote cloud servers.
              </p>
            </div>

            <p>
              This Privacy Policy explains how <strong className="text-white">Side Screen Share</strong> (&quot;Side Screen Share&quot;, &quot;the application&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles device information, system permissions, and user privacy during screen mirroring and secondary display casting sessions. The application is published and maintained by <strong className="text-white">AI Software Studio</strong>.
            </p>

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Do Not Collect</h2>
              <p>In accordance with the Google Play Developer Distribution Agreement and global privacy regulations, our application does <strong className="text-white">NOT</strong> collect, harvest, or transmit:</p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>Personal Identifiable Information (PII) including your full name, email address, physical address, or phone number</li>
                <li>User credentials, passwords, or authentication profiles (no registration is required)</li>
                <li>Content, text, images, or documents displayed on your screen during sharing sessions</li>
                <li>Keystrokes, passwords entered on your phone, or confidential on-screen data</li>
                <li>Device address books, contacts, call history, or SMS messages</li>
                <li>Precise GPS location or geo-tracking data</li>
                <li>Stored personal media, camera photos, or personal files</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. Device Permissions &amp; Screen Casting Technology</h2>
              <p>
                To provide seamless real-time screen sharing, display extension, and secondary screen casting, Side Screen Share utilizes specific Android system permissions with your explicit authorization:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Monitor className="w-4 h-4 text-cyan-400" />
                    <span>MediaProjection (Screen Capture API)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Required strictly to capture the screen frames in real time when you tap &quot;Start Cast&quot; and approve Android&apos;s system prompt. Video frames are encoded on-device and streamed directly to your designated receiving device (PC, TV, browser, or tablet). No video frames are ever recorded or uploaded to cloud storage.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Wifi className="w-4 h-4 text-blue-400" />
                    <span>Local Network &amp; Wi-Fi Access</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Used to discover compatible receiver displays (via UPnP, DLNA, mDNS, or local IP socket) on the same local Wi-Fi / LAN network. Streaming data flows strictly within your private local network.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Volume2 className="w-4 h-4 text-purple-400" />
                    <span>Internal Audio / Microphone (Optional)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    If you choose to stream audio alongside your screen mirroring, internal system audio is forwarded in real time to the receiving display. Audio data is not saved or transmitted to external servers.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Cast className="w-4 h-4 text-emerald-400" />
                    <span>Foreground Service (MediaProjection)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Required by Android OS to maintain a continuous, low-latency mirroring session and display a transparent status notification so you are always aware when screen sharing is active. You can stop casting at any time with a single tap.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-400 space-y-1">
                <p>
                  <strong className="text-slate-200">Point-to-Point Architecture:</strong> Side Screen Share operates on a direct local connection model (such as local WebSocket, RTSP, or WebRTC). Your data does not traverse our servers, ensuring your screen contents remain private to your local network.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. In-App Purchases &amp; Subscriptions</h2>
              <p>
                Side Screen Share may offer optional premium features (such as ad-free experience, ultra-low latency mode, or high-definition 60fps streaming). All billing and payments are processed directly through <strong>Google Play In-App Billing</strong>.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-300">
                <li>We do not collect, view, or store your credit card or financial details.</li>
                <li>All transaction handling complies with the <a href="https://policies.google.com/privacy" className="text-cyan-400 hover:text-cyan-300 underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                <li>Subscriptions can be managed or cancelled at any time via your Google Play Store account settings.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Advertising Partners</h2>
              <p>
                To provide free screen mirroring features, the app may display advertisements served by Google-certified ad networks, including <strong>Google AdMob</strong>. These ad networks may process non-personal, pseudonymous technical identifiers (such as the Google Advertising ID / AAID, device model, and OS version) to display and optimize advertisements.
              </p>
              <p className="text-sm">
                Advertisers never receive access to your screen content, network credentials, or mirroring data. You can reset or delete your advertising identifier at any time via Android Settings: <em>Settings &gt; Google &gt; Ads &gt; Delete advertising ID</em>. For more information, review <a href="https://policies.google.com/technologies/partner-sites" className="text-cyan-400 hover:text-cyan-300 underline" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps</a>.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Diagnostics &amp; Anonymous Crash Reports</h2>
              <p>
                We may use industry-standard developer diagnostics (such as Google Firebase Crashlytics) to collect aggregated, anonymous crash reports and stack traces. This information contains no personal data or screen content and is used solely to resolve streaming stability issues, fix bugs, and optimize performance across diverse Android devices.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">6. Children&apos;s Privacy (COPPA Compliance)</h2>
              <p>
                Side Screen Share is a general utility application intended for audiences aged 13 and older. We do not knowingly solicit, collect, or store personal information from children under the age of 13. If you believe that a child has provided us with personal information, please reach out via our contact email and we will promptly remove it.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">7. Data Retention &amp; User Rights (GDPR &amp; CCPA)</h2>
              <p>
                Under modern privacy frameworks such as the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), users possess rights regarding the access, correction, and deletion of personal data.
              </p>
              <p>
                Because <strong>Side Screen Share does not collect personal user accounts or transmit streaming sessions to external servers</strong>, your data remains solely within your control. You can clear local preferences and saved device pairings at any time within the app settings or by clearing the app data in Android Settings.
              </p>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">8. Security Safeguards</h2>
              <p>
                We employ standard Android security controls, application sandboxing isolation, and encrypted local network communication protocols to protect your streaming sessions and ensure data integrity.
              </p>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-cyan-400" />
                <span>9. Open-Source Attribution &amp; Licensing</span>
              </h2>
              <p>
                Side Screen Share is built with gratitude upon open-source software and adheres strictly to open-source copyright and licensing principles:
              </p>
              
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 my-4">
                <div className="flex items-start gap-3">
                  <Code2 className="w-5 h-5 text-cyan-400 mt-1 shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm">Core Application</p>
                    <p className="text-sm text-slate-300 mt-0.5">
                      Based on <a href="https://github.com/tranvuongquocdat/SideScreen" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline font-mono">Side Screen</a> by tranvuongquocdat, distributed under the <strong className="text-white font-medium">MIT License</strong>.
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-3 flex items-start gap-3">
                  <Monitor className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm">Windows &amp; Linux Server Infrastructure</p>
                    <p className="text-sm text-slate-300 mt-0.5">
                      The Windows &amp; Linux server components are based on <a href="https://github.com/duynguyenxdev/SideScreen" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline font-mono">duynguyenxdev/SideScreen</a>, distributed under the <strong className="text-white font-medium">MIT License</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                In compliance with the MIT License, original copyright notices and permission notices are retained. The software is provided &quot;as is&quot;, without warranty of any kind, express or implied.
              </p>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">10. Changes to This Privacy Policy</h2>
              <p>
                We may periodically update this Privacy Policy to reflect modifications in application functionality or regulatory requirements. Any updates will be published directly to this public webpage with an updated &quot;Last Updated&quot; date.
              </p>
            </section>

            {/* Section 11 */}
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">11. Contact &amp; Support</h2>
              <p>
                If you have questions, feedback, or privacy-related inquiries regarding Side Screen Share, please reach out to our dedicated support team:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-sm text-slate-300 space-y-1">
                <div>Application: Side Screen Share</div>
                <div>Package ID: com.aisoftwarestudio.sidescreenshare</div>
                <div>Developer: AI Software Studio</div>
                <div>Support Email: <a href="mailto:support@aisoftwarestudio.co" className="text-cyan-400 hover:underline">support@aisoftwarestudio.co</a></div>
                <div>Alternative Email: <a href="mailto:aisoftwaresupport@gmail.com" className="text-cyan-400 hover:underline">aisoftwaresupport@gmail.com</a></div>
                <div>Official Portal: <a href="https://aisoftwarestudio.co" className="text-cyan-400 hover:underline">https://aisoftwarestudio.co</a></div>
              </div>
            </section>
          </div>

          {/* Footer Back link */}
          <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              ← Return to AI Software Studio Home
            </Link>
            <Link href="/com.aisoftwarestudio.sidescreenshare/terms-of-service" className="hover:text-white transition-colors">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
