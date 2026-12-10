/**
 * Analytique sans cookie (Plausible/Umami). Ne fait rien si aucun provider
 * n'est chargé. Aucune donnée personnelle. Voir base/09 §13.
 */
type AnalyticsWindow = Window & {
  plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  umami?: { track: (event: string, data?: Record<string, string>) => void };
};

export function trackEvent(
  name: string,
  props?: Record<string, string>,
): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  if (w.plausible) {
    w.plausible(name, props ? { props } : undefined);
  } else if (w.umami) {
    w.umami.track(name, props);
  }
}
