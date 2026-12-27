const long = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
});

/** « 2026-11-14 » → « 14 novembre 2026 » */
export const formatDate = (iso: string) => long.format(new Date(iso));
