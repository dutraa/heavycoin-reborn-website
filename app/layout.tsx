import type { Metadata } from 'next';
import './globals.css';

const title = 'HeavyCoin Reborn | Project Overview';
const description = 'The community-led revival of HeavyCoin: HEFTY1 hybrid consensus, Public Testnet RC2 (20/20 verified suites), OpenSSL 3.x and Stratum mining pool readiness, 84M lifetime issuance cap, staking and Phase 5 Steps 9C and 9D public testing plans.';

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
