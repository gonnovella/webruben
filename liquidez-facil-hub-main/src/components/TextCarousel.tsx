import { useEffect, useRef, useState } from "react";

export type Testimonial = {
  name: string;
  text: string;
  meta?: string; // ej: "Google Reviews · 2022"
};

type Props = {
  items: Testimonial[];
  intervalMs?: number; // 4500 por defecto
};

const TextCarousel = ({ items, intervalMs = 4500 }: Props) => {
  const [i, setI] = useState(0);
  const timer = useRef<number | null>(null);

  const go = (n: number) => setI((p) => (p + n + items.length) % items.length);
  const to = (n: number) => setI(n);

  useEffect(() => {
    const start = () =>
      (timer.current = window.setInterval(() => go(1), intervalMs));
    const stop = () => {
      if (timer.current) window.clearInterval(timer.current);
      timer.current = null;
    };
    start();
    return stop;
  }, [intervalMs, items.length]);

  if (!items.length) return null;

  const t = items[i];

  return (
    <div className="relative rounded-2xl border border-border bg-card p-6 shadow-sm">
      <p className="font-inter text-sm leading-relaxed">“{t.text}”</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="font-inter text-sm text-muted-foreground">
          <strong className="text-foreground">{t.name}</strong>
          {t.meta ? ` · ${t.meta}` : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Anterior"
            onClick={() => go(-1)}
            className="rounded-md border px-2 py-1 text-xs hover:bg-accent/10"
          >
            ‹
          </button>
          <button
            aria-label="Siguiente"
            onClick={() => go(1)}
            className="rounded-md border px-2 py-1 text-xs hover:bg-accent/10"
          >
            ›
          </button>
        </div>
      </div>

      {/* dots */}
      <div className="mt-3 flex justify-center gap-1.5">
        {items.map((_, idx) => (
          <span
            key={idx}
            onClick={() => to(idx)}
            className={`h-1.5 w-5 cursor-pointer rounded-full ${
              idx === i ? "bg-primary" : "bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TextCarousel;
