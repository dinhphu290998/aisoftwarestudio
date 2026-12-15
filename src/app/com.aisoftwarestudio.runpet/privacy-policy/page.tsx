import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  ShieldCheck,
  MapPin,
  Cloud,
  Trash2,
  Bell,
  Lock,
  ArrowLeft,
  Mail,
  FileText,
  Compass,
  Activity,
} from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy — RunPet (com.aisoftwarestudio.runpet) | AI Software Studio',
  description:
    'Official Privacy Policy for RunPet (com.aisoftwarestudio.runpet) on Android and iOS. Explains Live GPS workout location handling, Google Sign-In cloud sync, leaderboard data, and account deletion.',
};

export default function RunPetPrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-emerald-500/30 font-sans">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-24">
        {/* Back navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Software Studio
        </Link>

        {/* Header Banner */}
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-950/60 via-slate-900 to-sky-950/50 border border-emerald-500/20 mb-10 sm:mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-center gap-2.5 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25">
              <ShieldCheck className="w-3.5 h-3.5" />
              Privacy Policy
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-300">
              Google Play &amp; App Store Compliant
            </span>
          </div>

          <h1 className="relative z-10 text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            RunPet — Live GPS Running &amp; 3D Pet Farm
          </h1>

          <div className="relative z-10 flex flex-wrap gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-400">
            <p>
              Package / Bundle ID:{' '}
              <span className="text-slate-200 font-mono">com.aisoftwarestudio.runpet</span>
            </p>
            <p>
              Platforms:{' '}
              <span className="text-slate-200">Android (Google Play) &amp; iOS (App Store)</span>
            </p>
            <p>
              Developer: <span className="text-slate-200">AI Software Studio</span>
            </p>
            <p>
              Last Updated: <span className="text-slate-200">December 15, 2026</span>
            </p>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6 sm:space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">
          {/* Section 1 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              1. Overview &amp; Scope
            </h2>
            <p>
              This Privacy Policy explains how <strong>AI Software Studio</strong> (&ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, stores, and protects
              information when you use the mobile application <strong>RunPet</strong> (Application /
              Bundle ID:{' '}
              <code className="text-emerald-300 font-mono text-xs sm:text-sm">
                com.aisoftwarestudio.runpet
              </code>
              ) on Android and iOS devices.
            </p>
            <p className="mt-3">
              RunPet turns your daily outdoor walks and runs into an interactive 3D pet farmstead
              adventure. We follow data minimization principles: we only process the location,
              account, and gameplay progress data required to power workout tracking, cloud save
              synchronization, and optional leaderboard rankings. We <strong>never sell</strong>{' '}
              your personal data or GPS location history to third parties.
            </p>
          </section>

          {/* Section 2 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-emerald-500/20">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
              2. Location Data &amp; Live GPS Workout Tracking
            </h2>
            <p className="mb-3">
              RunPet requests foreground location permissions on Android (
              <code className="text-slate-200 font-mono text-xs">ACCESS_FINE_LOCATION</code>,{' '}
              <code className="text-slate-200 font-mono text-xs">ACCESS_COARSE_LOCATION</code>,{' '}
              <code className="text-slate-200 font-mono text-xs">FOREGROUND_SERVICE_LOCATION</code>)
              and iOS (
              <code className="text-slate-200 font-mono text-xs">
                NSLocationWhenInUseUsageDescription
              </code>
              ) solely to deliver core fitness gameplay:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>Live Workout Telemetry:</strong> Measuring real-time walking and running
                distance, pace, duration, estimated calories burned, and route visualization while a
                workout session is active.
              </li>
              <li>
                <strong>Wild Pet Shard Discovery:</strong> Detecting proximity to in-game wild pet
                shard spawn points along your active route.
              </li>
              <li>
                <strong>Foreground Notification Transparency:</strong> On Android, active Live GPS
                sessions run via our dedicated foreground service (
                <code className="text-slate-200 font-mono text-xs">.GpsTrackingService</code>) with a
                persistent status notification so you always know when GPS tracking is running.
              </li>
              <li>
                <strong>No Continuous Background Harvesting:</strong> RunPet does not silently track
                your physical movements when you are not running a workout session. You can pause or
                end a workout at any time or revoke Location permissions from your device settings.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Cloud className="w-5 h-5 text-sky-400 shrink-0" />
              3. Account Sign-In, Cloud Sync &amp; Leaderboard Data
            </h2>
            <p className="mb-3">
              To preserve your progress across sessions and devices, RunPet provides account sign-in
              via <strong>Google Sign-In (OAuth 2.0)</strong> or Email Cloud authentication
              connected to our secure backend (
              <code className="text-slate-200 font-mono text-xs">api.snapvideo.asia</code>). When
              you sign in, we collect and synchronize:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>Account Profile Identifiers:</strong> Your email address, display name, and
                profile avatar URL returned during authentication.
              </li>
              <li>
                <strong>Synced Game &amp; Fitness State:</strong> Cumulative running distance (km),
                activity summaries, unlocked 3D animals count, farmstead habitats, and in-app
                fitness reward balances (coins, gems, berries, and pet shards).
              </li>
              <li>
                <strong>Global Leaderboard:</strong> When leaderboard participation is active, your
                display name, avatar, total distance, and collected pets count may appear in global
                runner rankings.
              </li>
              <li>
                <strong>On-Device Local Storage:</strong> App preferences, offline gameplay cache,
                and session settings are stored locally via{' '}
                <code className="text-slate-200 font-mono text-xs">SharedPreferences</code> on your
                device.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-amber-400 shrink-0" />
              4. Third-Party Services, Map Tiles &amp; No Ad Tracking
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-slate-300">
              <li>
                <strong>Map Tile Rendering (ArcGIS Online):</strong> When rendering live outdoor
                street and topographic maps, RunPet requests map tiles from{' '}
                <code className="text-slate-200 font-mono text-xs">server.arcgisonline.com</code>.
                Like any standard web map request, ArcGIS servers receive tile coordinates and your
                IP address solely to return map imagery.
              </li>
              <li>
                <strong>No Third-Party Ad Networks or Cross-App Tracking:</strong> RunPet does{' '}
                <strong>not</strong> integrate third-party advertising SDKs (such as AdMob) and does
                not track you across other companies&rsquo; apps or websites for targeted
                advertising (Apple App Tracking Transparency / ATT permission is not requested).
              </li>
              <li>
                <strong>User-Initiated OS Utilities:</strong> Sharing milestones (
                <code className="text-slate-200 font-mono text-xs">share_plus</code>), rating the
                app (<code className="text-slate-200 font-mono text-xs">in_app_review</code>), and
                opening external links (
                <code className="text-slate-200 font-mono text-xs">url_launcher</code>) run only
                when directly triggered by your action.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Bell className="w-5 h-5 text-violet-400 shrink-0" />
              5. Device Permissions Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  FINE / COARSE LOCATION &amp; iOS LOCATION
                </p>
                <p className="text-slate-400">
                  Tracks workout distance, pace, live map position, and nearby wild pet shards
                  during active runs.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  FOREGROUND_SERVICE_LOCATION &amp; WAKE_LOCK
                </p>
                <p className="text-slate-400">
                  Keeps GPS distance measurement accurate when your phone screen locks during an
                  outdoor run.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  POST_NOTIFICATIONS &amp; VIBRATE
                </p>
                <p className="text-slate-400">
                  Displays ongoing workout status notifications and delivers tactile haptic cues
                  when rewards are earned.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  INTERNET &amp; ACCESS_NETWORK_STATE
                </p>
                <p className="text-slate-400">
                  Used for account authentication, cloud save sync, leaderboard updates, and loading
                  map tiles.
                </p>
              </div>
            </div>
          </section>

          {/* Section 6 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-rose-500/20">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Trash2 className="w-5 h-5 text-rose-400 shrink-0" />
              6. Data Retention &amp; Account Deletion
            </h2>
            <p className="mb-3">
              You have full control over your RunPet data and account lifecycle in compliance with
              Google Play Data Deletion and Apple App Store Guideline 5.1.1(v):
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>In-App Account Deletion:</strong> Open RunPet, navigate to{' '}
                <strong>Settings &rarr; Account &rarr; Delete Account</strong> to permanently delete
                your cloud profile and purge synced farm/fitness progression from our server.
              </li>
              <li>
                <strong>Clear Local Progress:</strong> Use <strong>Reset Local Progress</strong>{' '}
                inside Settings or uninstall the app to wipe locally cached workouts and settings.
              </li>
              <li>
                <strong>Email Deletion Request:</strong> You can also request complete account and
                cloud data deletion at any time by emailing{' '}
                <a
                  href="mailto:support@aisoftwarestudio.com?subject=RunPet%20Account%20Deletion%20Request"
                  className="text-emerald-400 hover:underline font-medium"
                >
                  support@aisoftwarestudio.com
                </a>{' '}
                from your registered account email. Verified deletion requests are completed within
                30 days.
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Activity className="w-5 h-5 text-teal-400 shrink-0" />
              7. Fitness Rewards, Outdoor Safety &amp; Children&rsquo;s Privacy
            </h2>
            <p className="mb-3">
              <strong>Virtual Fitness Rewards:</strong> Coins, gems, berries, pet shards, and 3D
              animals earned in RunPet are entertainment and motivation rewards only; they carry no
              real-world monetary value and cannot be exchanged for currency.
            </p>
            <p className="mb-3">
              <strong>Outdoor Running Safety:</strong> Always stay aware of traffic, pedestrians,
              and physical obstacles while walking or running outdoors. Never look at your phone
              screen while crossing streets.
            </p>
            <p>
              <strong>Children&rsquo;s Privacy:</strong> RunPet is not directed to children under the
              age of 13 (or the minimum digital consent age required in your jurisdiction). We do
              not knowingly collect personal data from children under 13. If you believe a child has
              provided personal information, contact us for prompt deletion.
            </p>
          </section>

          {/* Section 8 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-indigo-400 shrink-0" />
              8. Security, Policy Updates &amp; Contact
            </h2>
            <p className="mb-3">
              All communication between RunPet and our cloud synchronization server uses encrypted
              HTTPS/TLS transport. While no electronic transmission is 100% immune to risk, we
              maintain technical safeguards to protect stored profile and progression records.
            </p>
            <p className="mb-4">
              We may update this Privacy Policy from time to time as RunPet adds new features. Any
              changes will be published on this page with a revised &ldquo;Last Updated&rdquo; date.
            </p>
            <div className="p-4 rounded-xl bg-slate-950/70 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-white font-semibold">AI Software Studio Privacy Support</p>
                <p className="text-xs sm:text-sm text-slate-400">
                  Questions, GDPR/CCPA requests, or account deletion inquiries
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:support@aisoftwarestudio.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors text-sm font-medium"
                >
                  <Mail className="w-4 h-4" />
                  support@aisoftwarestudio.com
                </a>
                <a
                  href="mailto:contact@aisoftwarestudio.co"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-slate-200 border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium"
                >
                  contact@aisoftwarestudio.co
                </a>
              </div>
            </div>
          </section>

          {/* Related Legal Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <Link
              href="/com.aisoftwarestudio.runpet/terms-of-service"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Read RunPet Terms of Service &rarr;
            </Link>
            <Link
              href="/"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              aisoftwarestudio.co
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
