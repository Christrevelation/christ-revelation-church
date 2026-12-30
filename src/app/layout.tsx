import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const ancola = localFont({
  src: [
    {
      path: "../../public/fonts/ancola/ancola-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/ancola/ancola-italic.ttf",
      weight: "400",
      style: "italic",
    }
  ],
  variable: "--font-ancola",
  display: "swap",
});

const openSauce = localFont({
  src: [
    {
      path: "../../public/fonts/open-sauce/OpenSauceOne-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/open-sauce/OpenSauceOne-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/open-sauce/OpenSauceOne-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/open-sauce/OpenSauceOne-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/open-sauce/OpenSauceOne-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/open-sauce/OpenSauceOne-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-open-sauce",
  display: "swap",
});

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import { ConfirmDialogProvider } from "@/components/ui/ConfirmDialogProvider";
import AdminLoginModal from "@/components/AdminLoginModal";
import ErrorToastHandler from "@/components/ErrorToastHandler";
import RuntimeSupabaseConfig from "@/components/RuntimeSupabaseConfig";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig, absoluteUrl } from "@/seo.config";
import { buildGlobalJsonLd } from "@/lib/seo/jsonld";

const verification: Metadata["verification"] = {
  ...(siteConfig.verification.google ? { google: siteConfig.verification.google } : {}),
  ...(siteConfig.verification.bing
    ? { other: { "msvalidate.01": siteConfig.verification.bing } }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl(siteConfig.defaultOgImage),
        alt: siteConfig.defaultOgImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: absoluteUrl(siteConfig.defaultOgImage),
        alt: siteConfig.defaultOgImageAlt,
      },
    ],
    ...(siteConfig.twitterHandle
      ? { site: siteConfig.twitterHandle, creator: siteConfig.twitterHandle }
      : {}),
  },
  robots: siteConfig.isProduction
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
      },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteConfig.lang}
      className={`${ancola.variable} ${openSauce.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <JsonLd data={buildGlobalJsonLd()} />
        <ConfirmDialogProvider>
          <RuntimeSupabaseConfig />
          <Navbar />
          {children}
          <Footer />
          <AdminLoginModal />
          <ErrorToastHandler />
          <Toaster position="top-center" />
        </ConfirmDialogProvider>
      </body>
    </html>
  );
}
