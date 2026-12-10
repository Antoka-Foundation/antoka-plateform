/** Types partagés du contenu éditorial. Voir base/09 §3. */

export type ContactIntent =
  | "pilote-evidence"
  | "acces-signe"
  | "etablissement"
  | "partenariat"
  | "autre";

export type Cta = {
  label: string;
  href: string;
  intent?: ContactIntent;
  variant?: "primary" | "secondary" | "link";
};

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  items: NavLink[];
  cta?: Cta;
};

export type NavItem = NavLink | NavGroup;

export function isNavGroup(item: NavItem): item is NavGroup {
  return "items" in item;
}

export type FooterColumn = {
  title: string;
  links: NavLink[];
};
