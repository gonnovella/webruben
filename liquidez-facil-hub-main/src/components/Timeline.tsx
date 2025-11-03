// src/components/Timeline.tsx
type Experience = {
  period: string;
  company: string;
  role: string;
  description: string;
  logo?: string; // ruta pública (p.ej. /logos/altria.png)
};

const experiences: Experience[] = [
  {
    period: "2025-Actualidad",
    company: "Savia Financiación",
    role: "Gestor de Empresas",
    description: "Acompaño a empresas y autónomos en su crecimiento, encontrando soluciones de liquidez rápidas y seguras fuera del circuito bancario tradicional.",
    logo: "/savia_logo.jpg",
  },
  {
    period: "2015–Actualidad",
    company: "Real Madrid C.F. / Pastelería Mallorca",
    role: "Supervisor Área VIP",
    description:
      "Gestión de equipos y servicio en entorno de máxima exigencia. Orientación absoluta al cliente.",
    logo: "/realmadrid.png", // o "/mallorca.png"
  },
  {
    period: "2023–Actualidad",
    company: "Airbnb",
    role: "Superhost",
    description:
      "Gestión profesionalizada de alojamientos. Excelencia en experiencia de huésped y rentabilidad.",
    logo: "/airbnb.png",
  },
  {
    period: "2025",
    company: "Altria Corpo",
    role: "Consultor Área Corporativa",
    description:
      "Estructuración de financiación de circulante y alternativas para empresas medianas y grandes. Diagnóstico, paquete documental y cierre.",
    logo: "/altria.jpg",
  },
  {
    period: "2022–2025",
    company: "IDF All Financing",
    role: "Experto en financiación empresarial",
    description:
      "Búsqueda y comparación de soluciones de liquidez (factoring, confirming, pagarés). Optimización de costes y plazos.",
    logo: "/idf.jpg",
  },
  {
    period: "2018–2022",
    company: "Bankia",
    role: "Analista de operaciones financieras",
    description:
      "Análisis de riesgo y formalización. Enlace entre empresa y entidad para aprobar y ejecutar operaciones.",
    logo: "/bankia.jpg",
  },
  {
    period: "2017–2018",
    company: "Cetelem",
    role: "Técnico en prevención de fraude",
    description:
      "Control de operaciones y prevención de fraude para proteger a clientes y negocio.",
    logo: "/cetelem.png",
  },
  
];

const Timeline = () => {
  return (
    <section id="trayectoria" className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary">Trayectoria</h2>
          <p className="font-inter text-muted-foreground mt-2">
            Experiencia en banca, financiación alternativa y gestión de activos
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="relative pl-8 md:pl-12 pb-8 border-l-2 border-accent/30 last:border-l-0 last:pb-0"
            >
              {/* Punto de la línea */}
              <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-accent border-4 border-background" />

              <div className="bg-card rounded-lg p-6 shadow-md hover:shadow-lg transition-all border border-border">
                {/* Cabecera: logo + textos + periodo */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3">
                    {/* Logo (opcional) */}
                    {exp.logo && (
                      <div className="shrink-0 rounded-lg border border-border/60 bg-white p-1 w-10 h-10 flex items-center justify-center overflow-hidden">
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          className="max-h-8 max-w-8 object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="font-poppins text-lg font-semibold text-primary">
                        {exp.company}
                      </h3>
                      <p className="font-inter text-sm font-medium text-accent">{exp.role}</p>
                    </div>
                  </div>

                  <span className="font-inter text-sm text-muted-foreground font-medium whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
