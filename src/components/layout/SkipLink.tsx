export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-gold-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-900"
    >
      Aller au contenu
    </a>
  );
}
