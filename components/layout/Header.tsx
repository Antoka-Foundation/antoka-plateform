'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

const mainNavigation = [
  { label: 'Produit', href: '/produit' },
  { label: 'Confiance', href: '/confiance' },
  { label: 'Écosystème', href: '/ecosysteme' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A1128]/80 backdrop-blur-md border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Logo & Desktop Nav */}
          <div className="flex items-center gap-10">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
              <Logo width={56} height={56} className="h-14 w-14 rounded-full" />
              <span className="text-white text-xl font-bold tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>Antoka</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {mainNavigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-white/80 hover:text-white text-[13px] font-semibold transition-colors flex items-center gap-1"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="text-white/70 hover:text-white transition-colors" aria-label="Changer de langue">
              <Globe size={18} />
            </button>
            <Link
              href="/produit"
              className="text-white/80 hover:text-white text-[13px] font-semibold transition-colors flex items-center gap-1"
            >
              Découvrir
              <ArrowUpRight size={14} className="text-white/50" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-semibold text-[13px] bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-colors"
            >
              Nous contacter
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-white/80"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0A1128] border-b border-white/10 shadow-2xl md:hidden">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {mainNavigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-3 py-4 text-base font-medium text-white hover:bg-white/5 rounded-xl"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-6 pb-2">
              <Link
                href="/contact"
                className="flex items-center justify-center w-full px-5 py-3 rounded-xl font-semibold text-sm bg-[#C9A227] text-[#0A1128]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
