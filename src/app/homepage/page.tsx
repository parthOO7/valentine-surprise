import { Metadata } from 'next';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TimelinePreview from './components/TimelinePreview';
import FinalCTA from './components/FinalCTA';

export const metadata: Metadata = {
  title: 'Our Love Story - Valentine\'s Day 2026',
  description: 'A special Valentine\'s Day surprise celebrating our love story and memories together.',
};

export default function Homepage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <TimelinePreview />
      <FinalCTA />
    </main>
  );
}