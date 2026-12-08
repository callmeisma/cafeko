/**
 * Visual primitives that mirror the in-store signs:
 * flat color panels, giant Chunko titles, blue pills, handwritten ink lines,
 * mascot stickers and the soft wave edge.
 */
import type { ReactNode } from "react";
import EkoPoseA from "./EkoPoseA";

/** Wavy edge. Put it inside a `relative` section; it draws in that section's color above (or below) it. */
export function Wave({ fill, position = "top" }: { fill: string; position?: "top" | "bottom" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 h-8 w-full md:h-14 ${fill} ${
        position === "top" ? "bottom-full -mb-px" : "top-full -mt-px rotate-180"
      }`}
    >
      <path d="M0 40 C 180 0, 360 0, 540 28 S 900 70, 1080 34 S 1340 4, 1440 22 L1440 64 L0 64 Z" />
    </svg>
  );
}

/** Blue rounded pill with cream text, like "Base of Vanilla…" / "The CAFÉKO way". */
export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-[1.4rem] bg-c-blue px-6 py-3 text-center text-lg leading-snug text-c-beige sm:text-xl ${className}`}
    >
      {children}
    </span>
  );
}

/** Handwritten black line, like "That you can pair with…" / "Fresh • Natural • Made daily". */
export function Scribble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-boyrun text-2xl text-c-ink sm:text-3xl ${className}`}>{children}</p>;
}

/** Giant sign headline. */
export function SignTitle({
  as: Tag = "h2",
  children,
  className = "text-c-orange",
}: {
  as?: "h1" | "h2" | "p";
  children: ReactNode;
  className?: string;
}) {
  return (
    <Tag className={`font-chunko tracking-[0.04em] text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.92] ${className}`}>
      {children}
    </Tag>
  );
}

/** Mascot sticker (decorative). */
export function Sticker({
  className = "",
  blob = "fill-c-beige",
  body = "fill-c-orange",
}: {
  className?: string;
  blob?: string;
  body?: string;
}) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <EkoPoseA className="h-full w-auto overflow-visible drop-shadow-sm" blobClassName={blob} charClassName={body} />
    </span>
  );
}
