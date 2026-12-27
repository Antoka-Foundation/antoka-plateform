"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { record } from "@/components/analytics/Analytics";
import { film } from "@/content/fr/film";
import s from "./Film.module.css";

const subscribe = () => () => {};

/**
 * Film explicatif muet. Rien n’est téléchargé avant la lecture, sauf l’affiche.
 * Sans JavaScript, les commandes natives du navigateur prennent le relais.
 */
export function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const idle = hydrated && !started;

  function play() {
    setStarted(true);
    record("Film played", location.pathname, "site", "method");
    video.current?.focus();
    // En cas d’échec, les commandes natives restent affichées.
    video.current?.play().catch(() => {});
  }

  return (
    <figure className={s.film}>
      <div className={s.screen}>
        <video
          ref={video}
          controls={!idle}
          tabIndex={idle ? -1 : undefined}
          playsInline
          preload="none"
          poster={film.poster}
          width={1280}
          height={720}
          aria-label={film.title}
        >
          {film.sources.map((source) => (
            <source key={source.src} {...source} />
          ))}
        </video>
        {idle && (
          <button type="button" onClick={play}>
            <span className={s.play} aria-hidden />
            <span>
              <strong>{film.title}</strong> {film.meta}
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <details>
          <summary>{film.transcript}</summary>
          <ol>
            {film.scenes.map(({ kicker, title, text }) => (
              <li key={kicker}>
                <strong>{title}</strong> {text}
              </li>
            ))}
          </ol>
          <p>{film.end}</p>
        </details>
      </figcaption>
    </figure>
  );
}
