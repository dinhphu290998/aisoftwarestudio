import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  ShieldCheck,
  Film,
  Camera,
  Mic,
  Cpu,
  HardDrive,
  Lock,
  Trash2,
  ArrowLeft,
  Mail,
  FileText,
  Sparkles,
} from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy — KapCut (com.aisoftwarestudio.kapcut) | AI Software Studio',
  description:
    'Official Privacy Policy for KapCut (com.aisoftwarestudio.kapcut) on Android and iOS. Explains 100% on-device video/photo editing, local AI portrait segmentation, camera, microphone, and media permissions.',
};

export default function KapCutPrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-cyan-500/30 font-sans">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-24">
        {/* Back navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Software Studio
        </Link>

        {/* Header Banner */}
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-cyan-950/60 via-slate-900 to-indigo-950/60 border border-cyan-500/20 mb-10 sm:mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-center gap-2.5 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25">
              <ShieldCheck className="w-3.5 h-3.5" />
              Privacy Policy
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300">
              Google Play &amp; App Store Compliant
            </span>
          </div>

          <h1 className="relative z-10 text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            KapCut — Pro Video &amp; Photo Editing Studio
          </h1>

          <div className="relative z-10 flex flex-wrap gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-400">
            <p>
              Package / Bundle ID:{' '}
              <span className="text-slate-200 font-mono">com.aisoftwarestudio.kapcut</span>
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
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
              1. Overview &amp; 100% On-Device Architecture
            </h2>
            <p>
              This Privacy Policy describes how <strong>AI Software Studio</strong> (&ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;) handles information when you use{' '}
              <strong>KapCut</strong> (Application / Bundle ID:{' '}
              <code className="text-cyan-300 font-mono text-xs sm:text-sm">
                com.aisoftwarestudio.kapcut
              </code>
              ) on Android and iOS devices.
            </p>
            <p className="mt-3">
              KapCut is engineered as an <strong>offline-first, on-device creative studio</strong>.
              Multi-track video rendering (AndroidX Media3 Transformer, GLSL shaders, and FFmpeg),
              photo grading, audio mixing, and AI cutouts run directly on your device hardware.{' '}
              <strong>
                We do not require an account login, and we never upload your personal photos,
                videos, audio recordings, or project drafts to studio cloud servers.
              </strong>
            </p>
          </section>

          {/* Section 2 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-cyan-500/20">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Film className="w-5 h-5 text-cyan-400 shrink-0" />
              2. Information &amp; Media Processing
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-slate-300">
              <li>
                <strong>No Account or Personal Profile Collection:</strong> KapCut does not require
                registration and does not collect your name, email address, phone number, contacts,
                or payment credentials.
              </li>
              <li>
                <strong>User-Selected Media Only:</strong> KapCut only accesses the specific photos,
                video clips, and audio tracks you explicitly import into your timeline or canvas,
                solely to edit and export your finished creations back to your device gallery.
              </li>
              <li>
                <strong>Local App Preferences &amp; Project Drafts:</strong> Language settings,
                editor preferences, and project drafts are stored strictly inside your
                device&rsquo;s private app storage and{' '}
                <code className="text-slate-200 font-mono text-xs">SharedPreferences</code>.
              </li>
              <li>
                <strong>Creator Ownership:</strong> You retain 100% ownership and copyright over
                every photo, reel, collage, and 4K video exported from KapCut.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-indigo-500/20">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />
              3. On-Device AI, Face Detection &amp; Speech Recognition
            </h2>
            <p className="mb-3">
              KapCut includes creative tools powered by on-device machine learning (Google ML Kit
              on-device models and platform speech recognition APIs):
            </p>
            <ul className="list-disc pl-5 space-y-2.5 text-slate-300">
              <li>
                <strong>Portrait Segmentation &amp; Face Detection (No Biometric Data):</strong>{' '}
                On-device selfie/subject segmentation and face detection execute ephemerally in
                local device memory strictly to generate portrait bokeh blurs, background cutouts,
                and beauty/filter framing masks. KapCut does <strong>not</strong> extract biometric
                identifiers, does not identify individuals, and never stores or transmits face data
                off your device.
              </li>
              <li>
                <strong>Image Labeling &amp; Text Recognition:</strong> Used locally to assist with
                smart media organization and creative overlays without transmitting your images to
                our servers.
              </li>
              <li>
                <strong>Voiceover &amp; Auto-Captions:</strong> Microphone audio and speech-to-text
                recognition operate only when you actively press Record or Dictate Captions. On iOS
                and Android, system speech recognition relies on your operating system&rsquo;s
                built-in Speech Recognition service subject to your OS settings.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Cpu className="w-5 h-5 text-emerald-400 shrink-0" />
              4. Zero Third-Party Ad Networks &amp; No Tracking
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-slate-300">
              <li>
                <strong>No Advertising SDKs or Behavioral Tracking:</strong> KapCut contains{' '}
                <strong>no</strong> third-party ad networks (such as AdMob), no cross-app tracking
                identifiers, and does not request Apple App Tracking Transparency (ATT) tracking
                permission.
              </li>
              <li>
                <strong>User-Triggered OS Actions:</strong> Sharing exported media (
                <code className="text-slate-200 font-mono text-xs">share_plus</code>), submitting
                an optional Store review (
                <code className="text-slate-200 font-mono text-xs">in_app_review</code>), or opening
                Store/support links (
                <code className="text-slate-200 font-mono text-xs">url_launcher</code>) run solely
                when initiated by you via native Android/iOS system dialogs.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <HardDrive className="w-5 h-5 text-amber-400 shrink-0" />
              5. Device Permissions Breakdown (Android &amp; iOS)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1 flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-cyan-400" />
                  MEDIA / PHOTO LIBRARY ACCESS
                </p>
                <p className="text-slate-400">
                  Android (<code className="text-slate-300">READ_MEDIA_IMAGES</code>,{' '}
                  <code className="text-slate-300">READ_MEDIA_VIDEO</code>,{' '}
                  <code className="text-slate-300">READ_MEDIA_AUDIO</code>, legacy storage) &amp;
                  iOS Photo Library permissions to import media for editing and save exported 4K
                  videos/photos to your gallery.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1 flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-indigo-400" />
                  CAMERA (OPTIONAL)
                </p>
                <p className="text-slate-400">
                  Android <code className="text-slate-300">CAMERA</code> &amp; iOS{' '}
                  <code className="text-slate-300">NSCameraUsageDescription</code> — used only when
                  you capture live photos or video clips directly inside a KapCut project.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1 flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-emerald-400" />
                  MICROPHONE &amp; SPEECH RECOGNITION
                </p>
                <p className="text-slate-400">
                  Android <code className="text-slate-300">RECORD_AUDIO</code> &amp; iOS{' '}
                  <code className="text-slate-300">NSMicrophoneUsageDescription</code> /{' '}
                  <code className="text-slate-300">NSSpeechRecognitionUsageDescription</code> —
                  used strictly for recording voiceovers and generating timed captions.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <p className="font-semibold text-white font-mono text-xs mb-1">
                  VIBRATE (HAPTIC FEEDBACK)
                </p>
                <p className="text-slate-400">
                  Provides subtle tactile feedback when trimming timeline clips, snapping keyframes,
                  or completing renders.
                </p>
              </div>
            </div>
          </section>

          {/* Section 6 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Trash2 className="w-5 h-5 text-rose-400 shrink-0" />
              6. Data Retention &amp; Deletion
            </h2>
            <p className="mb-3">
              Because KapCut does not create user accounts or upload personal media to studio
              servers, you remain in complete control of all data on your device:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                Delete individual project drafts or temporary cache files directly inside your
                device storage.
              </li>
              <li>
                Clear app data in Android/iOS Settings or uninstall KapCut to permanently erase all
                local app preferences and sandboxed draft files. (Exported media saved to your
                system gallery remains yours unless you delete it from your gallery.)
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-violet-400 shrink-0" />
              7. Children&rsquo;s Privacy, Policy Updates &amp; Contact
            </h2>
            <p className="mb-3">
              <strong>Children&rsquo;s Privacy:</strong> KapCut is not specifically directed to
              children under 13 and does not knowingly collect personal data from children.
            </p>
            <p className="mb-4">
              <strong>Policy Updates:</strong> We may update this Privacy Policy as we add new
              editing features or support updated Android/iOS OS requirements. Any updates will be
              posted on this page with an updated effective date.
            </p>
            <div className="p-4 rounded-xl bg-slate-950/70 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-white font-semibold">AI Software Studio Privacy Support</p>
                <p className="text-xs sm:text-sm text-slate-400">
                  Questions regarding KapCut permissions or privacy practices
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:support@aisoftwarestudio.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition-colors text-sm font-medium"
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
              href="/com.aisoftwarestudio.kapcut/terms-of-service"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Read KapCut Terms of Service &rarr;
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
