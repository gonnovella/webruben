// src/components/CarouselCard.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Mail } from "lucide-react";

type Props = {
  title: string;
  subtitle?: string;
  meta?: string;
  images: string[];
  // nuevos (opcionales)
  ctaLabel?: string;
  ctaGmailHref?: string;
  ctaMailHref?: string;
};

export default function CarouselCard({
  title, subtitle, meta, images,
  ctaLabel, ctaGmailHref, ctaMailHref,
}: Props) {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % images.length);
  const prev = () => setI((p) => (p - 1 + images.length) % images.length);

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
      {/* carrusel simple */}
      <div className="relative h-48">
        <img src={images[i]} alt={title} className="w-full h-full object-cover" />
        {images.length > 1 && (
          <>
            <button
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-1"
              onClick={prev}
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-1"
              onClick={next}
              aria-label="Siguiente"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      <div className="p-5">
        <h4 className="font-poppins text-lg font-semibold">{title}</h4>
        {subtitle && <p className="font-inter text-sm text-muted-foreground">{subtitle}</p>}
        {meta && <p className="font-inter text-xs text-muted-foreground mt-1">{meta}</p>}

        {/* CTA email (si viene) */}
        {(ctaGmailHref || ctaMailHref) && (
          <div className="mt-4 flex flex-col gap-2">
            {ctaGmailHref && (
              <Button asChild className="w-full">
                <a href={ctaGmailHref} target="_blank" rel="noopener noreferrer">
                  <Mail className="w-4 h-4 mr-2" />
                  {ctaLabel ?? "Escribir a Rubén (Gmail)"}
                </a>
              </Button>
            )}
            
          </div>
        )}
      </div>
    </div>
  );
}
