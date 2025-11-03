import { Button } from "@/components/ui/button";

const gmail = (to: string, subject?: string, body?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${
    subject ? `&su=${encodeURIComponent(subject)}` : ""
  }${body ? `&body=${encodeURIComponent(body)}` : ""}`;

const mailto = (to: string, subject?: string, body?: string) =>
  `mailto:${to}${
    subject || body ? "?" : ""
  }${subject ? `subject=${encodeURIComponent(subject)}` : ""}${
    subject && body ? "&" : ""
  }${body ? `body=${encodeURIComponent(body)}` : ""}`;

const RUBEN_EMAIL = "rgarciamiguel@saviafinanciacion.com";

function buildBody(topic: "Hipoteca" | "Planificación" | "Inversión") {
  return `Hola Rubén,

Quisiera comentar mi caso (${topic.toLowerCase()}).

Resumen:
- Situación:
- Objetivo:
- Teléfono y mejor horario:

Gracias.`;
}

const CARDS = [
  {
    img: "/serv-hipoteca.jpg",
    title: "Hipotecas 🏠",
    subtitle: "Comparativa real y negociación",
    bullets: [
      "Análisis de perfil y viabilidad",
      "Búsqueda y comparativa de condiciones",
      "Negociación y preaprobación",
      "Acompañamiento hasta firma",
    ],
    subject: "Hipoteca – Consulta",
    body: buildBody("Hipoteca"),
  },
  {
    img: "/serv-planificacion.jpg",
    title: "Planificación financiera 📊",
    subtitle: "Liquidez, ahorro, protección",
    bullets: [
      "Diagnóstico y mapa de objetivos",
      "Plan de acción medible",
      "Optimización fiscal y de costes",
      "Seguimiento trimestral",
    ],
    subject: "Planificación – Consulta",
    body: buildBody("Planificación"),
  },
  {
    img: "/serv-inversion.jpg",
    title: "Inversión 🪙",
    subtitle: "Asignación y control de riesgo",
    bullets: [
      "Definición de perfil y objetivos",
      "Carteras por perfil con costes claros",
      "Rebalanceo y reporting",
      "Disciplina y control del riesgo",
    ],
    subject: "Inversión – Consulta",
    body: buildBody("Inversión"),
  },
];

export default function FinanceServices() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="font-poppins text-2xl md:text-3xl font-bold text-primary">
            ¿En qué te ayudo?
          </h3>
          <p className="font-inter text-sm md:text-base text-muted-foreground mt-2">
            Diagnóstico rápido, propuesta clara y acompañamiento hasta el cierre.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CARDS.map((c) => {
            const gmailHref = gmail(RUBEN_EMAIL, c.subject, c.body);
            const mailHref = mailto(RUBEN_EMAIL, c.subject, c.body);

            return (
              <div key={c.title} className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                <div className="h-36 w-full overflow-hidden">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h4 className="font-poppins text-xl font-semibold">{c.title}</h4>
                  <p className="font-inter text-sm text-muted-foreground mt-1">{c.subtitle}</p>
                  <ul className="mt-4 space-y-2">
                    {c.bullets.map((b) => (
                      <li key={b} className="font-inter text-sm">• {b}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-col gap-2">
                    <Button asChild className="w-full">
                      <a href={gmailHref} target="_blank" rel="noopener noreferrer">
                        Solicitar por Gmail
                      </a>
                    </Button>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
