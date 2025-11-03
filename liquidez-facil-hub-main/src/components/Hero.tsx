import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Linkedin, CheckCircle } from "lucide-react";
import skylineImage from "@/assets/madrid-skyline.png";

const Hero = () => {
  const navigate = useNavigate();
  const scrollToContact = () => {
    const el = document.getElementById("contacto");
    if (!el) return;
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const bullets = [
    "Respuesta < 24h",
    "Sin CIRBE",
    "Proceso 100% digital",
  ];

  const metrics = [
    { value: "+12M €", label: "financiados" },
    { value: "+500", label: "empresas asesoradas" },
    { value: "Madrid", label: "España" },
  ];

  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Fondo skyline + gradiente */}
      <div className="absolute inset-0 -z-10">
        <img
          src={skylineImage}
          alt="Madrid skyline"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-background/80" />
      </div>

      {/* Pattern sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[38rem] w-[38rem] rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-3xl"
      />

      <div className="container mx-auto px-4 py-24 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Texto */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <h1 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-primary">Liquidez y estrategia</span>{" "}
              para empresas y patrimonios
            </h1>

            <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-2xl">
              Estructuro financiación corporativa y alternativa con foco en velocidad,
              claridad y resultados. Aplicación práctica también en inversión inmobiliaria.
            </p>

            {/* Bullets de confianza */}
            <ul className="flex flex-wrap gap-4 pt-2">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/50 px-4 py-2 text-sm font-medium backdrop-blur"
                >
                  <CheckCircle size={16} className="text-accent" />
                  {b}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button variant="hero" size="lg" onClick={scrollToContact}>
                Hablemos
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a
                  href="https://www.linkedin.com/in/ruben-garciamiguel-diazplaza-consultorareacorporativa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Linkedin size={20} />
                  LinkedIn
                </a>
              </Button>
            

</div>
          </div>

          {/* Tarjeta métrica “glass” */}
          <div className="lg:col-span-5 animate-fade-up" style={{ animationDelay: "0.05s" }}>
            <div className="rounded-2xl border border-border/60 bg-background/60 backdrop-blur p-6 md:p-8 shadow-xl">
              <div className="grid grid-cols-3 gap-4">
                {metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="font-poppins text-2xl md:text-3xl font-bold text-primary">
                      {m.value}
                    </div>
                    <div className="font-inter text-xs md:text-sm text-muted-foreground">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-border/60 pt-6 space-y-4">
                <p className="font-inter text-sm text-muted-foreground">
                  Consultor financiero corporativo · Gestor de inversiones inmobiliarias · Superhost de Airbnb
                </p>
                <div className="text-xs text-muted-foreground/80">
                  *Primer diagnóstico sin coste (15’). Documentación justa, cierre acompañado.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Franja de confianza opcional (logos en /public si quieres mostrarlos) */}
        {/* 
        <div className="mt-12 opacity-80">
          <div className="flex flex-wrap items-center gap-6 md:gap-10">
            <img src="/logo-savia.svg" alt="Savia" className="h-7" />
            <img src="/logo-jb.svg" alt="JB Capital" className="h-7" />
            <img src="/logo-sector.svg" alt="Sector" className="h-7" />
          </div>
        </div>
        */}
      </div>
    </section>
  );
};

export default Hero;
