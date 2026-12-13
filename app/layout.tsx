import type { Metadata } from 'next';
import './globals.css';

const title = 'HeavyCoin Reborn | Project Overview';
const description = 'The community-led revival of HeavyCoin: its HEFTY1 mining roots, proposed checkpoint design, and path to public testing.';

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL('https://heavycoin-reborn-website.vercel.app'),
  openGraph: { title, description, siteName: 'HeavyCoin Reborn', type: 'website', url: '/' },
  twitter: { card: 'summary', title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
