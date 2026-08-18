'use client';

import { useState } from 'react';
import Image from 'next/image';

interface TrustedLogoProps {
  name: string;
  src?: string;
}

export function TrustedLogo({ name, src }: TrustedLogoProps) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div
        className="text-xl font-bold text-white/90 tracking-tight"
        style={{ fontFamily: 'Outfit, sans-serif' }}
      >
        {name}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`Logo ${name}`}
      width={160}
      height={48}
      className="h-9 w-auto object-contain opacity-80 transition-opacity duration-300 hover:opacity-100"
      onError={() => setError(true)}
    />
  );
}
