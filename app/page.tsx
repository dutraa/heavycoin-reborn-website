import { About } from '@/components/About';
import { Advantages } from '@/components/Advantages';
import { Community } from '@/components/Community';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Roadmap } from '@/components/Roadmap';
import { Tokenomics } from '@/components/Tokenomics';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Advantages />
      <Tokenomics />
      <Roadmap />
      <Community />
      <Footer />
    </main>
  );
}
