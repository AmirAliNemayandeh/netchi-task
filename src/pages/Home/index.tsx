// src/pages/Home/index.tsx
import HeroSection from './components/Herosection';
import FeaturesSection from './components/FeaturesSection';
import PopularServices from './components/PopularServices';
import HowItWorks from './components/HowItWorks';
import CtaSection from './components/CtaSection';

export default function HomePage() {
  return (
    <div className="space-y-20">
      <HeroSection />
      <FeaturesSection />
      <PopularServices />
      <HowItWorks />
      <CtaSection />
    </div>
  );
}