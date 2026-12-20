import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/montserrat/300.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "./globals.css";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";

// Google Analytics: isi NEXT_PUBLIC_GA_ID di .env.local (contoh G-XXXXXXXXXX)
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.hero.headline.id}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description.id,
  keywords: [
    "Willem's Resto, Cafe & Bar",
    "restoran",
    "cafe",
    "bar",
    "restoran Samosir",
    "seafood Samosir",
    "restoran halal Danau Toba",
    "Willem's for Lake Toba",
    "reservasi",
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description.id,
    type: "website",
    siteName: siteConfig.name,
    images: [{ url: images.hero }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description.id,
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="font-sans font-light">
        {children}
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
