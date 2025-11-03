import { Button } from "@/components/ui/button";
import { CheckCircle, Sparkles, Handshake } from "lucide-react";

const AboutRich = () => {
  return (
    <section id="sobre-mi" className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary">Sobre mí</h2>
          <p className="font-inter text-muted-foreground mt-3">
            De la banca a la consultoría. De los números a las personas. Del corporate al ladrillo… y a la mesa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="font-poppins text-xl font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" /> Quién soy
            </h3>
            <p className="font-inter text-sm text-muted-foreground mt-2">
              He gestionado más de <strong>12M €</strong> en financiación corporativa y asesoro a
              <strong> +500 empresas</strong>. Aplico los mismos principios en inversión inmobiliaria
              y proyectos de eventos gastronómicos: <em>claridad, velocidad y excelencia</em>.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="font-poppins text-xl font-semibold flex items-center gap-2">
              <Handshake className="w-5 h-5 text-accent" /> Cómo trabajo
            </h3>
            <ul className="mt-2 space-y-2">
              {[
                "Diagnóstico en 15’ y documentación justa",
                "Propuesta clara y tiempos definidos",
                "Acompañamiento hasta el cierre (sin fricciones)",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent mt-0.5" />
                  <span className="font-inter text-sm text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button asChild variant="outline">
            <a
              href="https://www.linkedin.com/in/ruben-garciamiguel-diazplaza-consultorareacorporativa/"
              target="_blank" rel="noopener noreferrer"
            >
              Ver perfil completo en LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutRich;
