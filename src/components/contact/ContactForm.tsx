"use client";

import { useRouter } from "next/navigation";
import { recordRequest } from "@/components/analytics/Analytics";
import Link from "next/link";
import * as React from "react";
import { useActionState } from "react";
import {
  submitContact,
  type ContactState,
} from "@/app/[locale]/contact/actions";
import {
  contactCopy,
  intentCopy,
  privacy,
  intents,
  intentTypeOptions,
  type IntentValue,
} from "@/content/fr/contact";
import { cn } from "@/lib/utils";

const initialState: ContactState = { status: "idle" };

const fieldBase =
  "h-12 w-full rounded-[var(--radius-sm)] border border-navy-700 bg-navy-850 px-3 text-sm text-mist-100 placeholder:text-mist-500 focus-visible:border-gold-400 focus-visible:outline-none";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-xs text-contradictory-dark" role="alert">
      {message}
    </p>
  );
}

export function ContactForm({ defaultIntent }: { defaultIntent: IntentValue }) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initialState,
  );
  const confirmed = React.useRef(false);
  React.useEffect(() => {
    if (state.status !== "success" || !state.intent || confirmed.current)
      return;
    confirmed.current = true;
    recordRequest(state.intent);
    router.replace(
      "/contact?envoye=1&intent=" + encodeURIComponent(state.intent),
    );
  }, [state, router]);
  const [intent, setIntent] = React.useState<IntentValue>(defaultIntent);

  const copy = intentCopy[intent];
  const errors = state.errors ?? {};

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        event.preventDefault();
        if (isPending || state.status === "success") return;
        const data = new FormData(event.currentTarget);
        data.set("enhanced", "1");
        React.startTransition(() => formAction(data));
      }}
      className="flex flex-col gap-6"
    >
      <h1 className="text-3xl font-semibold text-mist-100" aria-live="polite">
        {copy.title}
      </h1>
      {/* Sélecteur d'intention */}
      <fieldset>
        <legend className="mb-3 font-sans text-sm font-semibold text-mist-100">
          Votre demande
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {intents.map((item) => (
            <label
              key={item.value}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border p-3 text-sm transition-colors",
                intent === item.value
                  ? "border-gold-500/50 bg-gold-500/5 text-mist-100"
                  : "border-navy-700 bg-navy-850 text-mist-300 hover:border-navy-600",
              )}
            >
              <input
                type="radio"
                name="intent"
                value={item.value}
                checked={item.value === intent}
                onChange={() => setIntent(item.value)}
                className="mt-0.5 accent-gold-500"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
        <FieldError message={errors.intent} />
      </fieldset>

      {/* Champs conditionnels */}
      {intent !== "autre" && (
        <div>
          <label
            htmlFor="organisation"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            {contactCopy.labels.organisation} *
          </label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            className={fieldBase}
          />
          <FieldError message={errors.organisation} />
        </div>
      )}

      {intent === "pilote-evidence" && (
        <div>
          <label
            htmlFor="type"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            Type d&apos;organisation *
          </label>
          <select id="type" name="type" required className={fieldBase}>
            <option value="">Choisir…</option>
            {intentTypeOptions["pilote-evidence"].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )}

      {intent === "acces-signe" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="type"
              className="mb-1.5 block text-sm font-medium text-mist-200"
            >
              Type d&apos;organisation *
            </label>
            <select id="type" name="type" required className={fieldBase}>
              <option value="">Choisir…</option>
              {intentTypeOptions["acces-signe"].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="langue"
              className="mb-1.5 block text-sm font-medium text-mist-200"
            >
              Langue préférée
            </label>
            <select id="langue" name="langue" className={fieldBase}>
              <option value="fr">Français</option>
              <option value="mg">Malgache</option>
            </select>
          </div>
        </div>
      )}

      {intent === "partenariat" && (
        <div>
          <label
            htmlFor="type"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            Nature du partenariat *
          </label>
          <select id="type" name="type" required className={fieldBase}>
            <option value="">Choisir…</option>
            {intentTypeOptions["partenariat"].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )}

      {intent === "etablissement" && (
        <div>
          <label
            htmlFor="type"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            Établissement *
          </label>
          <input
            id="type"
            name="type"
            type="text"
            required
            className={fieldBase}
          />
        </div>
      )}

      {/* Champs communs */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            {contactCopy.labels.name} *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={fieldBase}
          />
          <FieldError message={errors.name} />
        </div>
        <div>
          <label
            htmlFor="role"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            {contactCopy.labels.role} *
          </label>
          <input
            id="role"
            name="role"
            type="text"
            autoComplete="organization-title"
            required
            className={fieldBase}
          />
          <FieldError message={errors.role} />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            {contactCopy.labels.email} *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={fieldBase}
          />
          <FieldError message={errors.email} />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-sm font-medium text-mist-200"
          >
            {contactCopy.labels.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+261 …"
            className={fieldBase}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-mist-200"
        >
          {contactCopy.labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder={copy.help}
          maxLength={4000}
          aria-describedby="message-help"
          className="w-full rounded-[var(--radius-sm)] border border-navy-700 bg-navy-850 p-3 text-sm text-mist-100 placeholder:text-mist-500 focus-visible:border-gold-400 focus-visible:outline-none"
        />
      </div>

      <p id="message-help" className="text-sm text-mist-300">
        {copy.help} {privacy.hint}{" "}
        <Link className="underline" href="/confidentialite">
          {privacy.link}
        </Link>
      </p>
      {/* Champ piège (anti-robot) — masqué aux humains */}
      <div aria-hidden className="hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-mist-300">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 accent-gold-500"
        />
        <span>{contactCopy.consent}</span>
      </label>
      <FieldError message={errors.consent} />

      {state.status === "error" && state.message && (
        <p
          className="rounded-[var(--radius-sm)] border border-contradictory-dark/40 bg-contradictory-dark/10 p-3 text-sm text-contradictory-dark"
          role="alert"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending || state.status === "success"}
        className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-gold-500 px-6 font-semibold text-navy-900 transition-colors hover:bg-gold-600 disabled:opacity-60"
      >
        {isPending ? "Envoi…" : copy.button}
      </button>
    </form>
  );
}
