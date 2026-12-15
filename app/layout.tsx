import type { Metadata } from 'next';
import { Urbanist, Gilda_Display } from 'next/font/google';
import './globals.css';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-urbanist',
  display: 'swap',
});

const gildaDisplay = Gilda_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-gilda',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Goldmine Developers — Invest in Baku | Azerbaijan Investment Gateway',
  description:
    'Your gateway to business, real estate, agricultural and transportation investment opportunities in Baku, Azerbaijan with Goldmine Developers (Pvt) Ltd.',
  openGraph: {
    title: 'Goldmine Developers — Invest in Baku',
    description:
      'Discover structured business, villa, greenhouse and transport investment opportunities in Azerbaijan.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Goldmine Developers — Invest in Baku',
    description:
      'Discover structured business, villa, greenhouse and transport investment opportunities in Azerbaijan.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${urbanist.variable} ${gildaDisplay.variable}`}>
      <body className="antialiased selection:bg-[#f39419]/25 selection:text-[#1d1a1c]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
