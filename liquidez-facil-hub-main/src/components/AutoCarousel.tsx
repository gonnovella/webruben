import { useEffect, useRef, useState } from "react";

type Slide = { src: string; alt?: string; caption?: string };

type Props = {
  slides: Slide[];
  intervalMs?: number;  // 3000 por defecto
  aspect?: string;      // "aspect-[16/9]" por defecto
};

const AutoCarousel = ({ slides, intervalMs = 3000, aspect = "aspect-[9/16]" }: Props) => {
  const [i, setI] = useState(0);
  const timer = useRef<number | null>(null);

  const go = (n: number) => setI((p) => (p + n + slides.length) % slides.length);
  const to = (n: number) => setI(n);

  useEffect(() => {
    const start = () => (timer.current = window.setInterval(() => go(1), intervalMs));
    const stop = () => { if (timer.current) window.clearInterval(timer.current); timer.current = null; };
    start();
    return stop;
  }, [intervalMs, slides.length]);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-card ${aspect}`}
      onMouseEnter={() => timer.current && window.clearInterval(timer.current!)}
      onMouseLeave={() => (timer.current = window.setInterval(() => go(1), intervalMs))}
    >
      <img src={slides[i].src} alt={slides[i].alt || `slide-${i}`} className="w-full h-full object-cover" />
      {slides[i].caption && (
        <div className="absolute bottom-0 left-0 right-0 bg-black/45 text-white text-xs p-2">
          {slides[i].caption}
        </div>
      )}

      {/* Controles */}
      <button
        aria-label="Anterior"
        onClick={() => go(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white px-3 py-1 text-sm hover:bg-black/60"
      >
        ‹
      </button>
      <button
        aria-label="Siguiente"
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white px-3 py-1 text-sm hover:bg-black/60"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
        {slides.map((_, idx) => (
          <span
            key={idx}
            onClick={() => to(idx)}
            className={`h-1.5 w-5 cursor-pointer rounded-full ${idx === i ? "bg-white" : "bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AutoCarousel;
