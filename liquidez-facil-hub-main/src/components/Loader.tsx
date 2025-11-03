// src/components/Loader.tsx
import { useEffect } from "react";

type LoaderProps = {
  show: boolean;
};

const Loader = ({ show }: LoaderProps) => {
  // Evita scroll mientras se muestra el loader
  useEffect(() => {
    if (show) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/70 backdrop-blur-md">
      <div className="relative flex flex-col items-center">
        {/* halo/pulse suave */}
        <div className="absolute h-40 w-40 rounded-full bg-accent/20 blur-2xl animate-ping" />
        <div className="absolute h-52 w-52 rounded-full bg-primary/15 blur-3xl" />

        {/* LOGO */}
        <img
          src="/logo-brand.png"  // <-- cambia a tu archivo real si es otro
          alt="Logo"
          className="relative h-200 w-auto animate-[fadein_400ms_ease] drop-shadow"
        />

        {/* Línea de carga */}
        <div className="relative mt-6 h-1 w-40 overflow-hidden rounded-full bg-muted">
          <span className="absolute inset-y-0 left-0 w-1/3 animate-[loaderbar_1.2s_ease-in-out_infinite] bg-primary" />
        </div>
      </div>

      {/* Animaciones clave */}
      <style>{`
        @keyframes loaderbar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(50%); }
          100% { transform: translateX(200%); }
        }
        @keyframes fadein {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Loader;
