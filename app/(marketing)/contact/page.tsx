'use client';

import { useState, useTransition } from 'react';
import { submitContactForm } from '@/controllers/contact.controller';
import { institutionTypeLabels } from '@/models/schemas/contact-schema';
import type { ActionResult } from '@/models/types';
import {
  CheckCircle2,
  Loader2,
  AlertCircle,
  Mail,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  MessagesSquare,
  CalendarCheck,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { BackgroundParticles } from '@/components/ui/BackgroundParticles';

function ContactForm() {
  const [result, setResult] = useState<ActionResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await submitContactForm(formData);
      setResult(res);
    });
  };

  if (result?.success) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 flex items-center justify-center mb-6 animate-pulse-gold">
          <CheckCircle2 size={32} className="text-[#C9A227]" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Demande reçue !
        </h2>
        <p className="text-white/60 max-w-md leading-relaxed">
          Merci pour votre intérêt pour Antoka. Nous revenons vers vous sous 48h ouvrées pour organiser votre démo personnalisée.
        </p>
      </div>
    );
  }

  const errors = (!result?.success && result?.fieldErrors) || {};

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {!result?.success && result?.error && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
          {result.error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-1.5">
            Nom complet <span className="text-[#C9A227]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full px-4 py-3 rounded-xl bg-[#0A1128] border border-[#C9A227]/20 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#C9A227]/60 focus:ring-2 focus:ring-[#C9A227]/10 transition-all"
            placeholder="Votre nom"
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name[0]}</p>}
        </div>
        <div>
          <label htmlFor="organization" className="block text-sm font-medium text-white/80 mb-1.5">
            Organisation <span className="text-[#C9A227]">*</span>
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            required
            autoComplete="organization"
            className="w-full px-4 py-3 rounded-xl bg-[#0A1128] border border-[#C9A227]/20 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#C9A227]/60 focus:ring-2 focus:ring-[#C9A227]/10 transition-all"
            placeholder="Nom de votre institution"
          />
          {errors.organization && <p className="mt-1.5 text-xs text-red-400">{errors.organization[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="institutionType" className="block text-sm font-medium text-white/80 mb-1.5">
            Type d&apos;institution <span className="text-[#C9A227]">*</span>
          </label>
          <select
            id="institutionType"
            name="institutionType"
            required
            className="w-full px-4 py-3 rounded-xl bg-[#0A1128] border border-[#C9A227]/20 text-white text-sm focus:outline-none focus:border-[#C9A227]/60 focus:ring-2 focus:ring-[#C9A227]/10 transition-all appearance-none"
          >
            <option value="" className="text-white/30">Sélectionner...</option>
            {Object.entries(institutionTypeLabels).map(([value, label]) => (
              <option key={value} value={value} className="bg-[#0A1128]">
                {label}
              </option>
            ))}
          </select>
          {errors.institutionType && <p className="mt-1.5 text-xs text-red-400">{errors.institutionType[0]}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1.5">
            Email professionnel <span className="text-[#C9A227]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full px-4 py-3 rounded-xl bg-[#0A1128] border border-[#C9A227]/20 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#C9A227]/60 focus:ring-2 focus:ring-[#C9A227]/10 transition-all"
            placeholder="vous@institution.mg"
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email[0]}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-1.5">
          Message <span className="text-[#C9A227]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-3 rounded-xl bg-[#0A1128] border border-[#C9A227]/20 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#C9A227]/60 focus:ring-2 focus:ring-[#C9A227]/10 transition-all resize-none"
          placeholder="Décrivez votre contexte, vos besoins, vos volumes de vérification estimés..."
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message[0]}</p>}
      </div>

      <button
        type="submit"
        id="contact-submit"
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
      >
        {isPending ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Envoi en cours...
          </>
        ) : (
          'Envoyer ma demande de démo'
        )}
      </button>

      <p className="text-white/25 text-xs text-center">
        Vos données ne sont pas partagées avec des tiers. Nous répondons sous 48h ouvrées.
      </p>
    </form>
  );
}

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'contact@antoka.mg',
    href: 'mailto:contact@antoka.mg',
  },
  {
    icon: Clock,
    title: 'Délai de réponse',
    value: 'Sous 48h ouvrées',
  },
  {
    icon: MapPin,
    title: 'Localisation',
    value: 'Madagascar — équipe locale',
  },
];

const whatToShare = [
  'Volumes de vérification estimés',
  'Types de documents manipulés',
  'Contraintes IT & connectivité',
  'Exigences réglementaires',
];

const reassurances = [
  {
    icon: CalendarCheck,
    title: 'Démo personnalisée',
    text: 'Adaptée à vos cas d’usage réels.',
  },
  {
    icon: MessagesSquare,
    title: 'Réponse sous 48h',
    text: 'Un interlocuteur dédié, sans robot.',
  },
  {
    icon: ShieldCheck,
    title: 'Sans engagement',
    text: 'Un pilote avant toute décision.',
  },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#0A1128] pt-24 overflow-hidden">
      <BackgroundParticles className="absolute inset-0 -z-10" />

      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[50rem] h-[40rem] rounded-full bg-[#C9A227]/[0.06] blur-[130px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <ScrollReveal>
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C9A227]" />
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227]">
                  Demander une démo
                </p>
              </div>
              <h1
                className="text-4xl sm:text-5xl font-bold text-white mb-6"
                style={{ fontFamily: 'Outfit, sans-serif', lineHeight: 1.1 }}
              >
                Parlons de votre{' '}
                <span className="gold-gradient">contexte terrain</span>
              </h1>
              <p className="text-white/55 text-lg leading-relaxed mb-8">
                Chaque institution a ses propres contraintes — volumes, types de documents, infrastructure IT, exigences réglementaires. Décrivez-nous votre situation et nous adaptons la démo à vos cas d&apos;usage réels.
              </p>
            </ScrollReveal>

            {/* What we want to understand */}
            <ScrollReveal delay={1}>
              <div className="mb-10">
                <p className="text-sm font-semibold text-[#C9A227] mb-4 flex items-center gap-2">
                  <Sparkles size={16} />
                  Ce que nous voulons comprendre
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {whatToShare.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#C9A227]/10 bg-[#C9A227]/[0.03] text-white/70 text-sm"
                    >
                      <CheckCircle2 size={15} className="text-[#C9A227] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Contact details */}
            <ScrollReveal delay={2}>
              <div className="space-y-3 mb-10">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#C9A227]/10 border border-[#C9A227]/15 flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-[#C9A227]" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs font-medium uppercase tracking-wider">
                        {item.title}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white/80 text-sm hover:text-[#C9A227] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-white/80 text-sm">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Reassurance strip */}
            <ScrollReveal delay={3}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {reassurances.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl border border-[#C9A227]/10 bg-white/[0.02]"
                  >
                    <item.icon size={20} className="text-[#C9A227] mb-3" />
                    <div className="text-white font-semibold text-sm mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      {item.title}
                    </div>
                    <div className="text-white/40 text-xs leading-relaxed">{item.text}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Form */}
          <ScrollReveal delay={1}>
            <div className="lg:sticky lg:top-24 bg-[#0A1128] rounded-2xl border border-[#C9A227]/15 p-8 lg:p-10 relative overflow-hidden">
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/60 to-transparent"
                aria-hidden="true"
              />
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Planifions votre démo
                </h2>
                <p className="text-white/45 text-sm">
                  Réponse sous 48h ouvrées. Rien ne vous engage.
                </p>
              </div>
              <ContactForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
