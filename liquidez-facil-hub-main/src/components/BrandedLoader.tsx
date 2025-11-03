import { useEffect, useState } from "react";

type Props = {
  logoSrc: string;          // /images/brands/xxx.png
  bg?: string;              // color de fondo (hex o rgba)
  ringColor?: string;       // color del aro animado
  duration?: number;        // ms visible
  showOnMount?: boolean;    // true = aparece al montar (default)
};

const BrandedLoader = ({
  logoSrc,
  bg = "#ffffff",
  ringColor = "#3b82f6",
  duration = 700,
  showOnMount = true,
}: Props) => {
  const [show, setShow] = useState(showOnMount);

  useEffect(() => {
    if (!showOnMount) return;
    const t = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(t);
  }, [showOnMount, duration]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: bg }}
    >
      <div className="relative">
        {/* aro animado */}
        <div
          className="absolute -inset-6 rounded-full animate-pulse"
          style={{
            boxShadow: `0 0 0 2px ${ringColor}20, 0 0 0 12px ${ringColor}10, 0 0 60px ${ringColor}25`,
          }}
        />
        <div className="h-20 w-20 md:h-24 md:w-24 rounded-xl bg-white/90 border border-black/5 shadow-lg overflow-hidden flex items-center justify-center">
          <img
            src={logoSrc}
            alt="loader-brand"
            className="max-h-16 max-w-16 md:max-h-20 md:max-w-20 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default BrandedLoader;
