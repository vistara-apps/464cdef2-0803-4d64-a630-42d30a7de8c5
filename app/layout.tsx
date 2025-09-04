import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ad Remix - AI-Powered Ad Variations',
  description: 'Spin AI-powered ad variations and auto-post them to your social.',
  metadataBase: new URL('https://ad-remix.vercel.app'),
  openGraph: {
    title: 'Ad Remix',
    description: 'Spin AI-powered ad variations and auto-post them to your social.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
