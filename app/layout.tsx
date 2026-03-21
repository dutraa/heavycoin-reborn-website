import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HeavyCoin Reborn | Risen. Resistant. Rewarding.',
  description:
    'A polished Vercel-ready landing page for HeavyCoin Reborn: hybrid consensus, democratic governance, and a community-led revival.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'HeavyCoin Reborn',
    description:
      'Community-led revival of a classic cryptocurrency with hybrid consensus and governance-first storytelling.',
    url: 'https://example.com',
    siteName: 'HeavyCoin Reborn',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HeavyCoin Reborn',
    description:
      'A premium single-page site built for Vercel and ready for GitHub deployment.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
