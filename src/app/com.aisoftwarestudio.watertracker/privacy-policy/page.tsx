import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  ShieldCheck,
  Droplets,
  Database,
  Bell,
  HeartPulse,
  Trash2,
  Lock,
  ArrowLeft,
  Mail,
  FileText,
  WifiOff,
} from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy — Water Reminder (com.aisoftwarestudio.watertracker) | AI Software Studio',
  description:
    'Official Privacy Policy for Water Reminder (com.aisoftwarestudio.watertracker) on Google Play. Explains 100% local-first hydration data storage, exact alarm/notification permissions, and wellness disclaimer.',
};

export default function WaterReminderPrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-sky-500/30 font-sans">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-24">
        {/* Back navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-sky-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Software Studio
        </Link>

        {/* Header Banner */}
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-sky-950/60 via-slate-900 to-cyan-950/60 border border-sky-500/20 mb-10 sm:mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-center gap-2.5 text-sky-400 text-xs font-bold uppercase tracking-widest mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25">
              <ShieldCheck className="w-3.5 h-3.5" />
              Privacy Policy
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
              Google Play Compliant • 100% Offline
            </span>
          </div>

          <h1 className="relative z-10 text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Water Reminder — Smart Hydration Tracker
          </h1>

          <div className="relative z-10 flex flex-wrap gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-400">
            <p>
              Package ID:{' '}
              <span className="text-slate-200 font-mono">com.aisoftwarestudio.watertracker</span>
            </p>
            <p>
              Platform: <span className="text-slate-200">Android (Google Play)</span>
            </p>
            <p>
              Developer: <span className="text-slate-200">AI Software Studio</span>
            </p>
            <p>
              Last Updated: <span className="text-slate-200">December 16, 2026</span>
            </p>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6 sm:space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">
          {/* Section 1 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Droplets className="w-5 h-5 text-sky-400 shrink-0" />
              1. Overview &amp; Local-First Privacy
            </h2>
            <p>
              This Privacy Policy explains how <strong>AI Software Studio</strong> (&ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;) handles information when you use{' '}
              <strong>Water Reminder</strong> (also branded in-app as{' '}
              <strong>AquaPulse — Smart Water Reminder &amp; Hydration Tracker</strong>, Package ID:{' '}
              <code className="text-sky-300 font-mono text-xs sm:text-sm">
                com.aisoftwarestudio.watertracker
              </code>
              ).
            </p>
            <p className="mt-3">
              Water Reminder is built around a <strong>100% local-first, offline architecture</strong>.
              The app does not require an account login, does not declare internet access in its
              Android manifest, and stores your hydration logs, body profile inputs, custom
              beverages, and reminder schedules strictly on your own Android device. We{' '}
              <strong>never collect, upload, sell, or share</strong> your personal hydration or
              wellness data with third parties.
            </p>
          </section>

          {/* Section 2 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-sky-500/20">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Database className="w-5 h-5 text-sky-400 shrink-0" />
              2. Information Processed Locally on Your Device
            </h2>
            <p className="mb-3">
              All data entered into Water Reminder remains in your device&rsquo;s private app
              storage (<code className="text-slate-200 font-mono text-xs">SharedPreferences</code>)
              solely to power your daily hydration experience:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>Hydration Goal Profile (Optional Inputs):</strong> Metrics such as weight,
                activity level, local climate selection, and wake/sleep hours used strictly on-device
                to estimate your personalized daily fluid intake goal.
              </li>
              <li>
                <strong>Drink &amp; Hydration Logs:</strong> Timestamps, beverage types (water and
                custom drinks with hydration coefficients), intake volumes, streaks, and
                achievements displayed in your analytics charts and home screen widget (
                <code className="text-slate-200 font-mono text-xs">.WaterWidgetProvider</code>).
              </li>
              <li>
                <strong>Reminder Preferences:</strong> Custom notification intervals, quiet hours,
                language preference, and snooze states.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Bell className="w-5 h-5 text-amber-400 shrink-0" />
              3. Android Permissions &amp; Receivers Explained
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  POST_NOTIFICATIONS
                </p>
                <p className="text-slate-400">
                  Displays timely water reminder notifications and interactive quick-log actions
                  (&ldquo;Quick Add&rdquo; and &ldquo;Snooze&rdquo; via{' '}
                  <code className="text-slate-300">.WaterActionReceiver</code>).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  SCHEDULE_EXACT_ALARM
                </p>
                <p className="text-slate-400">
                  Ensures scheduled hydration reminders fire reliably at your chosen reminder
                  times via <code className="text-slate-300">.WaterReminderReceiver</code>.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  RECEIVE_BOOT_COMPLETED
                </p>
                <p className="text-slate-400">
                  Automatically restores your active daily water reminder schedule after your
                  Android device restarts.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  VIBRATE &amp; WAKE_LOCK
                </p>
                <p className="text-slate-400">
                  Provides haptic notification vibration and briefly wakes the reminder service so
                  scheduled alerts are not missed while the screen is off.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <WifiOff className="w-5 h-5 text-emerald-400 shrink-0" />
              4. Zero Ads, Zero Tracking &amp; Third-Party Actions
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-slate-300">
              <li>
                <strong>No Ad Networks or Analytics SDKs:</strong> Water Reminder contains{' '}
                <strong>no</strong> third-party advertising SDKs (such as AdMob) and no hidden
                usage-tracking telemetry.
              </li>
              <li>
                <strong>User-Initiated OS Features:</strong> If you manually tap to share a
                hydration milestone (<code className="text-slate-200 font-mono text-xs">share_plus</code>
                ) or leave a Google Play rating (
                <code className="text-slate-200 font-mono text-xs">in_app_review</code>), those
                actions are handled directly by your device&rsquo;s native Android share sheet or
                Google Play dialog only when triggered by you.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-cyan-500/20">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <HeartPulse className="w-5 h-5 text-rose-400 shrink-0" />
              5. Health &amp; Wellness Disclaimer
            </h2>
            <p>
              Water Reminder provides personalized daily fluid-intake estimates based on general
              hydration formulas (weight, activity level, and climate).{' '}
              <strong>
                It is a general wellness and habit-tracking companion, not a medical device
              </strong>
              , and does not provide medical advice, diagnosis, or treatment. Always consult a
              qualified healthcare professional and adjust your daily hydration target accordingly if
              you have kidney, cardiovascular, or other health conditions requiring fluid
              management.
            </p>
          </section>

          {/* Section 6 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Trash2 className="w-5 h-5 text-rose-400 shrink-0" />
              6. Data Retention, Deletion &amp; Children&rsquo;s Privacy
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>Full User Control &amp; Data Reset:</strong> You can reset or clear all
                stored hydration logs, preferences, and profile data anytime inside{' '}
                <strong>Profile &amp; Settings</strong>, or permanently delete all app data by
                clearing app storage or uninstalling Water Reminder.
              </li>
              <li>
                <strong>Children&rsquo;s Privacy:</strong> Water Reminder does not knowingly collect
                any personal information from children under 13, as no personal data is collected
                or transmitted off-device.
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-indigo-400 shrink-0" />
              7. Policy Updates &amp; Contact Information
            </h2>
            <p className="mb-4">
              We may update this Privacy Policy from time to time if new hydration features or
              Android permission requirements are introduced. Any revisions will be posted here with
              an updated &ldquo;Last Updated&rdquo; date.
            </p>
            <div className="p-4 rounded-xl bg-slate-950/70 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-white font-semibold">AI Software Studio Privacy Support</p>
                <p className="text-xs sm:text-sm text-slate-400">
                  Questions regarding Water Reminder permissions or data privacy
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:support@aisoftwarestudio.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors text-sm font-medium"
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
              href="/com.aisoftwarestudio.watertracker/terms-of-service"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Read Water Reminder Terms of Service &rarr;
            </Link>
            <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
              aisoftwarestudio.co
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
