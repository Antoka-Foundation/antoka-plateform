import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { FounderQuoteSection } from '@/components/sections/FounderQuoteSection';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { PillarsSection } from '@/components/sections/PillarsSection';
import { HubSection } from '@/components/sections/HubSection';
import { ModulesGrid } from '@/components/sections/ModulesGrid';
import { ComplianceSection } from '@/components/sections/ComplianceSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { FAQSection } from '@/components/sections/FAQSection';

export const metadata: Metadata = {
  title: 'Antoka — Vérification documentaire d\'identité pour Madagascar',
  description:
    'Le premier moteur de vérification documentaire offline-first conçu pour Madagascar. CIN verte, PRODIGY biométrique, conformité CMIL. Demandez une démo.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <PillarsSection />
      <HubSection />
      <ModulesGrid />
      <ComplianceSection />
      <HowItWorksSection />
      <FounderQuoteSection />
      <FAQSection />
    </>
  );
}
