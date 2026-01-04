import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import { FormDialogProvider } from "@/contexts/FormDialogContext";
import { FormDialogContent } from "@/components/ui/FormDialog";
import { StructuredData } from "@/components/seo/StructuredData";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://neighborhood-helper.pages.dev'),
  title: {
    default: '雞婆鄰里互助會 | GDG Tainan 社群分享平台',
    template: '%s | 雞婆鄰里互助會'
  },
  description: '記錄你在 GDG Tainan 社群的分享貢獻。透過雞婆點數（GP）系統，讓你的熱情與付出被真實看見。立即開始你的分享之旅！',
  keywords: ['GDG Tainan', '社群分享', '雞婆點數', 'GP', '好想工作室', '技術分享', '知識交流', '社群活動', '台南', '開發者社群'],
  authors: [{ name: 'GDG Tainan' }],
  creator: 'GDG Tainan',
  publisher: 'GDG Tainan',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_TW',
    url: 'https://neighborhood-helper.pages.dev',
    siteName: '雞婆鄰里互助會',
    title: '雞婆鄰里互助會 | 你的「雞婆」，值得被看見',
    description: '記錄你在 GDG Tainan 社群的分享貢獻。透過雞婆點數（GP）系統，讓你的熱情與付出被真實看見。',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: '雞婆鄰里互助會 - GDG Tainan 社群分享平台',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '雞婆鄰里互助會 | 你的「雞婆」，值得被看見',
    description: '記錄你在 GDG Tainan 社群的分享貢獻。透過雞婆點數（GP）系統，讓你的熱情與付出被真實看見。',
    images: ['/images/twitter-image.png'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  alternates: {
    canonical: 'https://neighborhood-helper.pages.dev',
  },
  verification: {
    google: '168pWDy3A4F1O86c0gtwiqtTvzWnHthWFx44rYpVxnA',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" className="scroll-smooth">
      <body className={`${workSans.variable} antialiased`}>
        <StructuredData />
        <FormDialogProvider>
          {children}
          <FormDialogContent />
        </FormDialogProvider>
      </body>
    </html>
  );
}
