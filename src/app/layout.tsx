import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@/components/Analytics';
import { SITE_URL } from '@/lib/wordpress';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/assets/images/seo-fat-favicon.png' },
  verification: { google: 'ZJVrqPApsyT4qhwA6F88nBWFfz3TlD0hyjIKGqHxUWQ' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US">
      <body suppressHydrationWarning>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
