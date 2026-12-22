import '@/site/styles.css';
import type { Metadata } from 'next';
import { Anton, Google_Sans_Flex } from 'next/font/google';
import type { ReactNode } from 'react';
import { ContactDialog } from '@/site/contact/ContactDialog';
import { hero } from '@/site/content/home';
import { Footer } from '@/site/layout/footer/Footer';
import { Header } from '@/site/layout/header/Header';
import { MotionSettings } from '@/site/layout/MotionSettings';
import { PageBlur } from '@/site/layout/PageBlur';
import { SmoothScroll } from '@/site/layout/SmoothScroll';

const display = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const text = Google_Sans_Flex({
  subsets: ['latin'],
  variable: '--font-google-sans-flex',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = { title: 'SEOFAT', description: hero.lead, robots: 'noindex, nofollow' };

/** Shell of the new design: fonts, header, footer, contact pop-up and smooth scrolling. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${display.variable} ${text.variable} flex min-h-svh flex-col font-text text-body antialiased`}>
      <MotionSettings>
        <Header />
        {children}
        <Footer />
        <ContactDialog />
      </MotionSettings>
      <PageBlur />
      <SmoothScroll />
    </div>
  );
}
