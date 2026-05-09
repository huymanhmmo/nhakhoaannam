import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/layout/FloatingCTA";
import JsonLd from "@/components/shared/JsonLd";
import { SITE_URL } from "@/lib/site";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nha Khoa Tâm An Nam Định | Phòng Khám Nha Khoa Uy Tín",
    template: "%s | Nha Khoa Tâm An Nam Định",
  },
  description:
    "Phòng Khám Nha Khoa Tâm An tại 233B Trần Nhật Duật, TP Nam Định. Dịch vụ: Trồng Răng Implant, Niềng Răng, Răng Sứ Thẩm Mỹ, Tẩy Trắng Răng. Công nghệ Nhật Bản. Tư vấn miễn phí.",
  keywords: [
    "nha khoa Nam Định",
    "phòng khám nha khoa Nam Định",
    "trồng răng implant Nam Định",
    "niềng răng Nam Định",
    "răng sứ thẩm mỹ Nam Định",
    "nha khoa Tâm An",
    "nhổ răng khôn Nam Định",
    "tẩy trắng răng Nam Định",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    siteName: "Nha Khoa Tâm An Nam Định",
    title: "Nha Khoa Tâm An Nam Định | Phòng Khám Nha Khoa Uy Tín",
    description:
      "Phòng Khám Nha Khoa Tâm An - Công nghệ Flapless Implant Nhật Bản, Robot X-Guide chính xác 0.1mm. Tư vấn miễn phí. 233B Trần Nhật Duật, Nam Định.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nha Khoa Tâm An Nam Định",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nha Khoa Tâm An Nam Định",
    description: "Phòng Khám Nha Khoa Tâm An - Uy tín, hiện đại, giá hợp lý tại Nam Định",
  },
  alternates: {
    canonical: "/",
  },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/* Google Analytics 4 */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
