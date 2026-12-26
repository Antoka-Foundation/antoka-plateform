import {
  ArrowLeftRight,
  CircleCheck,
  CircleDashed,
  Contrast,
} from "lucide-react";
import { statuses } from "@/content/fr/statuses";
import { cn } from "@/lib/utils";
import s from "@/components/landing/editorial.module.css";

const icons = {
  verified: CircleCheck,
  partial: Contrast,
  unverifiable: CircleDashed,
  contradictory: ArrowLeftRight,
};

/** Les quatre statuts et leur définition, toujours visibles. */
export function StatusList() {
  return (
    <dl className={cn(s.statuses, s.rise)}>
      {statuses.map(({ key, label, definition }) => {
        const Icon = icons[key];
        return (
          <div key={key} data-status={key}>
            <dt>
              <Icon aria-hidden />
              {label}
            </dt>
            <dd>{definition}</dd>
          </div>
        );
      })}
    </dl>
  );
}
