// src/pages/NotFound.tsx
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-chunko tracking-[0.04em] text-8xl uppercase text-c-orange">404</h1>
      <p className="font-boyrun text-2xl text-c-ink">
        Page not found
      </p>
      <Link
        to="/"
        className="rounded-full bg-c-blue px-7 py-4 font-boyrun uppercase text-c-beige"
      >
        Back to home →
      </Link>
    </div>
  );
}