import type { Metadata } from 'next';
import { Manrope, Plus_Jakarta_Sans, Cairo } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SHROOQ Business Management LLC | Premium Corporate Services Dubai',
  description:
    'SHROOQ Business Management LLC — Dubai\'s premier corporate advisory firm. Expert business setup, UAE company formation, Golden Visa, banking concierge, and corporate compliance services.',
  keywords: [
    'business setup Dubai',
    'company formation UAE',
    'free zone license',
    'mainland company Dubai',
    'UAE Golden Visa',
    'corporate services Dubai',
    'business management UAE',
    'SHROOQ Business Management',
  ],
  authors: [{ name: 'SHROOQ Business Management LLC' }],
  creator: 'SHROOQ Business Management LLC',
  metadataBase: new URL('https://shrooq.ae'),
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://shrooq.ae',
    siteName: 'SHROOQ Business Management LLC',
    title: 'SHROOQ Business Management LLC | Premium Corporate Services Dubai',
    description:
      'Premier corporate advisory and business setup services in Dubai, UAE. Your gateway to business excellence in the Middle East.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHROOQ Business Management LLC',
    description: 'Premier corporate services and business setup in Dubai, UAE.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${jakarta.variable} ${cairo.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2F5D62" />
      </head>
      <body className="grain">
        {children}
      </body>
    </html>
  );
}
