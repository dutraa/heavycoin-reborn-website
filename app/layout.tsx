import type { Metadata } from 'next';
import './globals.css';

const title = 'HeavyCoin Reborn | Project Overview';
const description = 'The community-led revival of HeavyCoin: HEFTY1 hybrid consensus, Phase 4 Public Testnet RC1 (18/18 verified suites), 84M lifetime issuance cap, staking and Phase 5 public testing plans.';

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
