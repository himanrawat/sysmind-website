import type { Metadata } from 'next';
import { Instrument_Serif, Inter, Inter_Tight } from 'next/font/google';
import { ReactLenis } from 'lenis/react';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
});
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument-serif',
});

export const metadata: Metadata = {
  title: {
    default: 'Sysmind',
    template: '%s | Sysmind',
  },
  description: 'Sysmind recruitment services for employers and job seekers.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-white font-sans text-ink antialiased">
        <ReactLenis
          root
          options={{ anchors: true, respectReducedMotion: true }}
        />
        {children}
      </body>
    </html>
  );
}
