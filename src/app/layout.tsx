import type { Metadata, Viewport } from 'next';
import { SITE } from '@/data/site';
import { alexBrush, montserrat, poppins, pretendard } from './fonts';
import '@/styles/globals.scss';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: ['프론트엔드 개발자', 'UI 개발자', '퍼블리셔', 'React', 'Vue', 'Next.js', 'Nuxt', '이지선 포트폴리오'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE.url,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: '/images/img_codejs.png', width: 1902, height: 903 }],
  },
  icons: {
    icon: [
      { url: '/images/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/images/apple-touch-icon.png',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [pretendard, montserrat, poppins, alexBrush].map((f) => f.variable).join(' ');
  return (
    <html lang="ko" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}
