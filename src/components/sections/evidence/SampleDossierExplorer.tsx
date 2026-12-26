"use client";

import Link from "next/link";
import { eHero } from "@/content/fr/evidence-operator";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { StatusPill, type EvidenceStatus } from "@/components/ui/StatusPill";
import { sampleDossier, type SampleStatus } from "@/content/fr/sample-dossier";
import { statuses, statusLabel } from "@/content/fr/statuses";
import { cn } from "@/lib/utils";

type FlatAttribute =
  (typeof sampleDossier.families)[number]["attributes"][number] & {
    familyId: string;
    familyIndex: number;
    familyLabel: string;
  };

const all: FlatAttribute[] = sampleDossier.families.flatMap((f) =>
  f.attributes.map((a) => ({
    ...a,
    familyId: f.id,
    familyIndex: f.index,
    familyLabel: f.label,
  })),
);

const statusOrder = statuses.map(({ key }) => key);

export function SampleDossierExplorer({
  initialAttr,
  initialStatus,
}: {
  initialAttr?: string;
  initialStatus?: SampleStatus | "all";
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [selectedId, setSelectedId] = React.useState<string>(
    all.find((a) => a.id === initialAttr)?.id ?? all[0].id,
  );
  const [filter, setFilter] = React.useState<SampleStatus | "all">(
    initialStatus ?? "all",
  );
  const [query, setQuery] = React.useState("");
  const rowRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const searchRef = React.useRef<HTMLInputElement>(null);

  const counts = React.useMemo(() => {
    const base = { verified: 0, partial: 0, unverifiable: 0, contradictory: 0 };
    for (const a of all) base[a.status as SampleStatus] += 1;
    return base;
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((a) => {
      if (filter !== "all" && a.status !== filter) return false;
      if (!q) return true;
      return (
        a.label.toLowerCase().includes(q) ||
        a.reason.toLowerCase().includes(q) ||
        a.familyLabel.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  const selected =
    all.find((a) => a.id === selectedId) ?? filtered[0] ?? all[0];

  function syncUrl(attrId: string, statut: SampleStatus | "all") {
    const params = new URLSearchParams();
    params.set("attr", attrId);
    if (statut !== "all") params.set("statut", statut);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function select(id: string) {
    setSelectedId(id);
    syncUrl(id, filter);
    // Le détail précédent se referme : garder la ligne choisie à l’écran.
    requestAnimationFrame(() =>
      rowRefs.current[id]?.scrollIntoView({ block: "nearest" }),
    );
  }

  function changeFilter(next: SampleStatus | "all") {
    setFilter(next);
    const first = all.find((a) => next === "all" || a.status === next);
    const nextId = first?.id ?? selectedId;
    setSelectedId(nextId);
    syncUrl(nextId, next);
  }

  /** Le sommaire mène à la première ligne de la famille, tous statuts affichés. */
  function openFamily(familyId: string) {
    const first = all.find((a) => a.familyId === familyId);
    if (!first) return;
    setQuery("");
    setFilter("all");
    setSelectedId(first.id);
    syncUrl(first.id, "all");
    requestAnimationFrame(() =>
      rowRefs.current[first.id]?.scrollIntoView({ block: "center" }),
    );
  }

  function onRowKeyDown(event: React.KeyboardEvent, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = filtered[Math.min(index + 1, filtered.length - 1)];
      if (next) {
        setSelectedId(next.id);
        syncUrl(next.id, filter);
        rowRefs.current[next.id]?.focus();
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = filtered[Math.max(index - 1, 0)];
      if (next) {
        setSelectedId(next.id);
        syncUrl(next.id, filter);
        rowRefs.current[next.id]?.focus();
      }
    }
  }

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "/" && document.activeElement !== searchRef.current) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-10 xl:grid-cols-[13rem_minmax(0,1fr)_minmax(0,24rem)]">
      {/* Sommaire des familles */}
      <nav aria-label="Familles du dossier" className="hidden xl:block">
        <ul className="sticky top-28 flex flex-col gap-1">
          {sampleDossier.families.map((family) => (
            <li key={family.id}>
              <button
                type="button"
                onClick={() => openFamily(family.id)}
                aria-current={selected.familyId === family.id}
                className="flex w-full cursor-pointer aria-[current=true]:bg-brume aria-[current=true]:font-medium items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-left text-sm text-ink-700 hover:bg-brume"
              >
                <span>
                  <span className="mr-2 font-mono text-[0.8rem] text-ink-600">
                    {String(family.index).padStart(2, "0")}
                  </span>
                  {family.label}
                </span>
                <span className="font-mono text-[0.8rem] text-ink-600">
                  {family.attributes.length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Lignes */}
      <div className="min-w-0">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-600"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un attribut (touche /)"
              aria-label="Rechercher un attribut"
              className="h-12 w-full rounded-[var(--radius-sm)] border border-[#7b8a9e] bg-white pl-10 pr-3 text-base text-ink-900 placeholder:text-ink-600 focus-visible:outline-2 focus-visible:outline-navy-900"
            />
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrer par statut"
          >
            <button
              type="button"
              onClick={() => changeFilter("all")}
              aria-pressed={filter === "all"}
              className={cn(
                "min-h-11 cursor-pointer rounded-[var(--radius-sm)] border px-3.5 text-sm font-medium transition-colors",
                filter === "all"
                  ? "border-navy-900 bg-navy-900 !text-white text-bronze"
                  : "border-line text-ink-700 hover:border-navy-900 hover:text-ink-900",
              )}
            >
              Tous ({all.length})
            </button>
            {statusOrder.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => changeFilter(status)}
                aria-pressed={filter === status}
                className={cn(
                  "min-h-11 cursor-pointer rounded-[var(--radius-sm)] border px-3.5 text-sm font-medium transition-colors",
                  filter === status
                    ? "border-navy-900 bg-navy-900 !text-white text-bronze"
                    : "border-line text-ink-700 hover:border-navy-900 hover:text-ink-900",
                )}
              >
                {statusLabel[status]} ({counts[status]})
              </button>
            ))}
          </div>
        </div>

        <ul
          className="mt-5 divide-y divide-line border-y border-line"
          role="list"
        >
          {filtered.map((attr, index) => (
            <li key={attr.id}>
              <button
                ref={(el) => {
                  rowRefs.current[attr.id] = el;
                }}
                type="button"
                onClick={() => select(attr.id)}
                onKeyDown={(e) => onRowKeyDown(e, index)}
                aria-current={selected.id === attr.id}
                className={cn(
                  "flex w-full scroll-mt-24 flex-col gap-1.5 cursor-pointer px-3 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy-900",
                  selected.id === attr.id
                    ? "bg-brume shadow-[inset_3px_0_0_var(--color-gold-500)]"
                    : "hover:bg-brume/60",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-base font-medium text-ink-900">
                    {attr.label}
                  </span>
                  <StatusPill
                    tone="paper"
                    status={attr.status as EvidenceStatus}
                  />
                </span>
                <span className="flex items-center justify-between gap-3">
                  <span className="text-sm text-ink-600">{attr.reason}</span>
                  <span className="font-mono text-[0.8rem] text-ink-600">
                    {attr.familyIndex.toString().padStart(2, "0")}
                  </span>
                </span>
              </button>
              {/* Sur mobile, la preuve s’ouvre sous la ligne touchée. */}
              {selected.id === attr.id && (
                <div className="pb-5 lg:hidden">
                  <Detail attribute={attr} />
                </div>
              )}
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="py-6 text-center text-sm text-ink-700">
              Aucun attribut ne correspond à votre recherche.
            </li>
          )}
        </ul>
      </div>

      {/* Détail */}
      <aside className="hidden lg:block lg:sticky lg:top-28 lg:self-start">
        <Detail attribute={selected} />
      </aside>
    </div>
  );
}

function Detail({ attribute: selected }: { attribute: FlatAttribute }) {
  return (
    <div className="border-t-[3px] border-gold-500 bg-ivory-50 p-6 shadow-[0_0_0_1px_rgb(11_22_39/0.08),0_40px_64px_-48px_rgb(11_22_39/0.5)] md:p-8">
      <p className="font-mono text-[0.8rem] text-ink-600">
        {selected.familyLabel}
      </p>
      <h2 className="mt-1 font-display text-3xl text-ink-900">
        {selected.label}
      </h2>
      <div className="mt-2">
        <StatusPill tone="paper" status={selected.status as EvidenceStatus} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 font-mono text-[0.84rem] leading-relaxed">
        <div className="col-span-2">
          <dt className="text-ink-600">Motif</dt>
          <dd className="text-ink-900">{selected.reason}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-ink-600">Pièce</dt>
          <dd className="text-ink-900">{selected.piece}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-ink-600">Source</dt>
          <dd className="text-ink-900">{selected.source}</dd>
        </div>
        <div>
          <dt className="text-ink-600">Date</dt>
          <dd className="text-ink-900">{selected.date}</dd>
        </div>
        <div>
          <dt className="text-ink-600">Règle</dt>
          <dd className="text-ink-900">{selected.rule}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-ink-600">Analyste → Réviseur</dt>
          <dd className="text-ink-900">
            {selected.analyst} → {selected.reviewer}
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-ink-600">
        Pièce illustrative · Références de règles illustratives · Données
        fictives.
      </p>
      <Link
        className="mt-5 inline-flex min-h-11 items-center font-medium text-bronze underline underline-offset-4"
        href={eHero.primary.href}
      >
        {eHero.primary.label}
      </Link>
    </div>
  );
}
