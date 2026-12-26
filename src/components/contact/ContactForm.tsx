"use client";
import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import {
  submitContact,
  type ContactState,
} from "@/app/[locale]/contact/actions";
import {
  contactCopy as c,
  generalNeeds,
  evidenceNeeds,
  signeNeeds,
} from "@/content/fr/contact";
import type { Offer } from "@/content/fr/offers";
import { record, channel } from "@/components/analytics/Analytics";
import { site } from "@/config/site";
import s from "@/components/landing/editorial.module.css";

export function ContactForm({
  code,
  initial = "",
}: {
  code: Offer | "contact";
  initial?: string;
}) {
  const [fallback, nativeAction] = useActionState(submitContact, {
    status: "idle",
  } as ContactState);
  const [state, action, pending] = useActionState(
    async (prev: ContactState, data: FormData): Promise<ContactState> => {
      try {
        return await submitContact(prev, data);
      } catch {
        return { status: "error", message: c.network };
      }
    },
    fallback,
  );
  const started = useRef(false),
    confirmed = useRef(false);
  const reference = useRef<string>("");
  const receipt = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status === "success" && !confirmed.current) {
      confirmed.current = true;
      receipt.current?.focus();
      record("Request confirmed", location.pathname, code, "form");
    }
  }, [state, code]);
  const signe = code === "S" || code === "signe";
  const options = signe
    ? signeNeeds
    : code === "contact"
      ? generalNeeds
      : evidenceNeeds;
  const fixed = code === "B" || code === "C";
  if (state.status === "success")
    return (
      <div ref={receipt} tabIndex={-1} role="status" className={s.receipt}>
        <CircleCheck aria-hidden />
        <h3>{c.success}</h3>
        <p>
          {c.reference} <strong>{state.reference}</strong>
        </p>
        <p>{c.next}</p>
      </div>
    );
  return (
    <form
      className={s.form}
      action={nativeAction}
      onChange={() => {
        if (!started.current) {
          started.current = true;
          record("Form started", location.pathname, code, "form");
        }
      }}
      onSubmit={(e) => {
        e.preventDefault();
        if (pending) return;
        const data = new FormData(e.currentTarget);
        reference.current ||= crypto.randomUUID?.() ?? "";
        if (reference.current) data.set("reference", reference.current);
        data.set("source", channel());
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="code" value={code} />
      <input
        type="text"
        name="website"
        autoComplete="off"
        tabIndex={-1}
        hidden
      />
      <div>
        {c.hint}
        <p>{c.required}</p>
      </div>
      <label>
        {c.organisation}
        <input
          required
          minLength={2}
          maxLength={120}
          autoComplete="organization"
          name="organisation"
        />
      </label>
      <label>
        {c.role}
        <input
          required
          minLength={2}
          maxLength={100}
          autoComplete="organization-title"
          name="role"
        />
      </label>
      <label className={s.wide}>
        {c.email}
        <input
          required
          type="email"
          maxLength={254}
          autoComplete="email"
          name="email"
        />
      </label>
      {fixed ? (
        <input
          type="hidden"
          name="need"
          value={evidenceNeeds[code === "B" ? 0 : 1]}
        />
      ) : (
        <label className={s.wide}>
          {c.need}
          <select name="need" required defaultValue={initial}>
            <option value="">{c.select}</option>
            {options.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      )}
      {signe && (
        <>
          <label>
            {c.type}
            <input name="type" required maxLength={90} />
          </label>
          <label>
            {c.frequency}
            <input name="frequency" required maxLength={90} />
          </label>
        </>
      )}
      {code !== "contact" && (
        <label>
          {signe ? c.quantity : c.volume}
          <input
            required
            name="volume"
            type="number"
            min="1"
            max="999999"
            defaultValue={code === "B" ? 5 : code === "C" ? 1 : undefined}
          />
        </label>
      )}
      <label className={code === "contact" ? s.wide : undefined}>
        {c.deadline}
        <input type="date" name="deadline" />
      </label>
      <label className={s.wide}>
        {c.message}
        <textarea name="message" rows={3} maxLength={900} />
      </label>
      <label className={s.check}>
        <input type="checkbox" name="consent" required />
        {c.consent}
      </label>
      <div>
        <Link href="/confidentialite">{c.privacy}</Link>
        <p>{c.intro}</p>
      </div>
      {state.status === "error" && <div role="alert">{state.message}</div>}
      <div>
        <button className={s.button} disabled={pending}>
          {pending ? c.pending : c.submit}
          <ArrowRight aria-hidden />
        </button>
      </div>
      <div>
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </div>
    </form>
  );
}
