import type { Metadata } from "next";
import { Inter, Prompt, Sarabun, Lora } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const prompt = Prompt({
  subsets: ["thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
  display: "swap",
});

const sarabun = Sarabun({
  subsets: ["thai"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sarabun",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thonburi Lanta Clinic — Healthcare on Koh Lanta",
  description: "A premium medical clinic on Koh Lanta with 24/7 emergency response contact, English-speaking doctors, and international health insurance direct billing.",
  keywords: [
    "clinic in koh lanta",
    "doctor koh lanta",
    "emergency koh lanta",
    "คลินิกเกาะลันตา",
    "หมอเกาะลันตา"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TXQT3NJ3');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JZ1D2VNBK5"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-JZ1D2VNBK5');
          `}
        </Script>
      </head>
      <body
        className={`${inter.variable} ${prompt.variable} ${sarabun.variable} ${lora.variable} font-sans antialiased bg-warm-white text-dark`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TXQT3NJ3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Providers>
          <Navbar />
          <main className="min-height-[calc(100vh-64px)] pt-16">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

