"use client";
import Image from "next/image";
import { useState } from "react";
import styles from "./beta.module.css";

const themes = [
  {
    id: "core",
    name: "Ladimus Core",
    mood: "The original energy.",
    copy: "Brushed silver. Deep graphite. An emerald thread through everything you keep.",
  },
  {
    id: "castle",
    name: "Castle Night",
    mood: "A quieter kind of focus.",
    copy: "A moonlit atmosphere for the same private collection of memories.",
  },
  {
    id: "sunset",
    name: "Pixel Sunset",
    mood: "A little warmth. A different world.",
    copy: "A nostalgic horizon, with every saved memory still within reach.",
  },
  {
    id: "aurora",
    name: "Aurora Vault",
    mood: "Room to think.",
    copy: "Cool light and an open sky. Your familiar Home, in another atmosphere.",
  },
] as const;
export function BetaThemes() {
  const [selected, setSelected] = useState(0);
  const theme = themes[selected] ?? themes[0];
  return (
    <div className={styles.themes}>
      <div className={styles.themeCopy}>
        <div
          className={styles.themeButtons}
          role="group"
          aria-label="Choose a Recall theme"
        >
          {themes.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected === index}
              aria-controls="theme-preview"
              onClick={() => setSelected(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{theme.mood}</h3>
          <p>{theme.copy}</p>
        </div>
        <p className={styles.caption}>
          Actual Build 30 Home across all four themes. Synthetic QA view
          renders; no personal memories. Background artwork is part of the app.
        </p>
      </div>
      <figure id="theme-preview" className={styles.themePreview}>
        <div className={styles.phone}>
          <Image
            key={theme.id}
            src={`/images/recall/beta/home-${theme.id}.webp`}
            alt={`Build 30 compact Home in ${theme.name}, showing Search, saved ticket thumbnails, notes and links. Synthetic test fixture.`}
            width={720}
            height={1600}
            sizes="(max-width: 600px) 76vw, 300px"
          />
        </div>
        <figcaption className={styles.caption}>
          {theme.name} · Synthetic fixture render
        </figcaption>
      </figure>
    </div>
  );
}
