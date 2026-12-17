"use client";

import Link from "next/link";
import { eHero } from "@/content/fr/evidence-operator";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { StatusPill, type EvidenceStatus } from "@/components/ui/StatusPill";
import { sampleDossier, type SampleStatus } from "@/content/fr/sample-dossier";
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

const statusOrder: SampleStatus[] = [
  "verified",
  "partial",
  "unverifiable",
  "contradictory",
];

const statusLabels: Record<SampleStatus, string> = {
  verified: "Vérifié",
  partial: "Partiel",
  unverifiable: "Non vérifiable",
  contradictory: "Contradictoire",
};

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
  }

  function changeFilter(next: SampleStatus | "all") {
    setFilter(next);
    const first = all.find((a) => next === "all" || a.status === next);
    const nextId = first?.id ?? selectedId;
    setSelectedId(nextId);
    syncUrl(nextId, next);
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
    <div className="grid gap-6 lg:grid-cols-[240px_1fr_340px]">
      {/* Sommaire des familles */}
      <nav aria-label="Familles du dossier" className="hidden lg:block">
        <ul className="sticky top-24 flex flex-col gap-1">
          {sampleDossier.families.map((family) => (
            <li key={family.id}>
              <button
                type="button"
                onClick={() => changeFilter("all")}
                className="flex w-full items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-left text-sm text-mist-300 hover:bg-navy-800"
              >
                <span>
                  <span className="mr-2 font-mono text-[11px] text-mist-500">
                    {String(family.index).padStart(2, "0")}
                  </span>
                  {family.label}
                </span>
                <span className="font-mono text-[11px] text-mist-500">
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
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mist-500"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un attribut (touche /)"
              aria-label="Rechercher un attribut"
              className="h-11 w-full rounded-[var(--radius-sm)] border border-navy-700 bg-navy-850 pl-10 pr-3 text-sm text-mist-100 placeholder:text-mist-500 focus-visible:border-gold-400 focus-visible:outline-none"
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
                "rounded-full border px-3 py-1 text-xs font-medium",
                filter === "all"
                  ? "border-gold-500/50 text-gold-400"
                  : "border-navy-700 text-mist-400 hover:text-mist-200",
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
                  "rounded-full border px-3 py-1 text-xs font-medium",
                  filter === status
                    ? "border-gold-500/50 text-gold-400"
                    : "border-navy-700 text-mist-400 hover:text-mist-200",
                )}
              >
                {statusLabels[status]} ({counts[status]})
              </button>
            ))}
          </div>
        </div>

        <ul
          className="mt-5 divide-y divide-navy-700 border-y border-navy-700"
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
                onFocus={() => setSelectedId(attr.id)}
                onKeyDown={(e) => onRowKeyDown(e, index)}
                aria-current={selected.id === attr.id}
                className={cn(
                  "flex w-full flex-col gap-1.5 px-2 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-400",
                  selected.id === attr.id ? "bg-navy-800" : "hover:bg-navy-850",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-mist-100">
                    {attr.label}
                  </span>
                  <StatusPill status={attr.status as EvidenceStatus} />
                </span>
                <span className="flex items-center justify-between gap-3">
                  <span className="text-xs text-mist-500">{attr.reason}</span>
                  <span className="font-mono text-[11px] text-mist-500">
                    {attr.familyIndex.toString().padStart(2, "0")}
                  </span>
                </span>
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="py-6 text-center text-sm text-mist-400">
              Aucun attribut ne correspond à votre recherche.
            </li>
          )}
        </ul>
      </div>

      {/* Détail */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mist-500">
            {selected.familyLabel}
          </p>
          <h2 className="mt-1 font-sans text-lg font-semibold text-mist-100">
            {selected.label}
          </h2>
          <div className="mt-2">
            <StatusPill status={selected.status as EvidenceStatus} />
          </div>

          <dl className="mt-4 flex flex-col gap-3 border-t border-navy-700 pt-4 font-mono text-[12px] leading-relaxed">
            <div>
              <dt className="uppercase tracking-wide text-mist-500">Motif</dt>
              <dd className="text-mist-200">{selected.reason}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-mist-500">Pièce</dt>
              <dd className="text-mist-200">{selected.piece}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-mist-500">Source</dt>
              <dd className="text-mist-200">{selected.source}</dd>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <dt className="uppercase tracking-wide text-mist-500">Date</dt>
                <dd className="text-mist-200">{selected.date}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wide text-mist-500">Règle</dt>
                <dd className="text-mist-200">{selected.rule}</dd>
              </div>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-mist-500">
                Analyste → Réviseur
              </dt>
              <dd className="text-mist-200">
                {selected.analyst} → {selected.reviewer}
              </dd>
            </div>
          </dl>

          <p className="mt-4 rounded-[var(--radius-sm)] border border-navy-700 bg-navy-900 px-3 py-2 text-[11px] text-mist-500">
            Pièce illustrative · Références de règles illustratives · Données
            fictives.
          </p>
        </div>
        <Link
          className="inline-block mt-4 text-gold-400 underline"
          href={eHero.primary.href}
        >
          {eHero.primary.label}
        </Link>
      </aside>
    </div>
  );
}
