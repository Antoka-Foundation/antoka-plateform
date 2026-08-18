import Image from 'next/image';

export function Logo({ width = 32, height = 32, className }: { width?: number; height?: number; className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="Logo Antoka"
      width={width}
      height={height}
      className={className}
    />
  );
}
