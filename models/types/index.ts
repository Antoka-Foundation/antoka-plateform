// ── Shared TypeScript types for Antoka ──────────────────

export interface Module {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  mockupType: 'terminal' | 'qr' | 'scoring' | 'offline' | 'ecosystem' | 'capture';
  darkBackground: boolean;
}

export interface Pillar {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProofNumber {
  id: string;
  value: string;
  label: string;
  sublabel?: string;
}

export interface HowItWorksStep {
  id: string;
  step: string;
  title: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

export interface ComplianceBadge {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
}

export interface EcosystemModule {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  comingSoon: boolean;
  color: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export interface ProblemFact {
  id: string;
  stat: string;
  label: string;
  description: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  organization: string;
  institutionType: 'banque' | 'imf' | 'mobile_money' | 'regulateur' | 'integrateur' | 'autre';
  email: string;
  message: string;
}

export type ActionResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Partial<Record<keyof ContactFormData, string[]>> };
