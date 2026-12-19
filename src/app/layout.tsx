import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MMTWZ4DL";
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-1H7DH5PGN0";
const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";

// Self-hosted Geist (variable weight) so builds don't depend on fonts.googleapis.com
const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aisoftwarestudio.co"),
  title: {
    default: "AI Software Studio | Premium Mobile App Development",
    template: "%s | AI Software Studio",
  },
  description: "Pioneering the next generation of mobile applications. We blend cutting-edge AI with exceptional user experiences to build software that matters. Award-winning app development studio.",
  keywords: [
    "AI Software Studio",
    "Mobile App Development",
    "App Studio",
    "AI Integration",
    "React Native",
    "iOS Development",
    "Android Development",
    "Premium Software",
    "Custom App Development"
  ],
  alternates: {
    canonical: "https://aisoftwarestudio.co",
  },
  authors: [{ name: "AI Software Studio", url: "https://aisoftwarestudio.co" }],
  creator: "AI Software Studio",
  publisher: "AI Software Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "AI Software Studio | Premium Mobile App Development",
    description: "Pioneering the next generation of mobile applications. We blend cutting-edge AI with exceptional user experiences to build software that matters.",
    url: "https://aisoftwarestudio.co",
    siteName: "AI Software Studio",
    images: [
      {
        url: "/og-studio.png",
        width: 1200,
        height: 630,
        alt: "AI Software Studio - Mobile Apps & UA Growth Academy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Software Studio",
    description: "Pioneering the next generation of mobile applications.",
    images: ["/og-studio.png"],
  },
  verification: GSC_VERIFICATION ? { google: GSC_VERIFICATION } : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://aisoftwarestudio.co/#organization",
                  "name": "AI Software Studio",
                  "url": "https://aisoftwarestudio.co",
                  "logo": "https://aisoftwarestudio.co/icon.svg",
                  "description": "Premium Mobile App Development Studio building AI-powered applications and utilities with over 10M+ global downloads.",
                  "email": "aisoftwaresupport@gmail.com",
                  "telephone": "+84397460055",
                  "sameAs": [
                    "https://play.google.com/store/apps/dev?id=7874747514330689945"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://aisoftwarestudio.co/#website",
                  "url": "https://aisoftwarestudio.co",
                  "name": "AI Software Studio",
                  "publisher": {
                    "@id": "https://aisoftwarestudio.co/#organization"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
        {GTM_ID && (
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
