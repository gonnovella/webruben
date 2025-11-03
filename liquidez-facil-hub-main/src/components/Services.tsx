import { useState } from "react";
import { TrendingUp, Wallet, Building } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Services = () => {
  const services = [
    {
      id: "financing",
      icon: TrendingUp,
      title: "Financiación corporativa",
      description:
        "Factoring, confirming y préstamos alternativos para ganar oxígeno de tesorería sin fricción bancaria.",
      benefits: ["Agilidad", "Documentación optimizada", "Acompañamiento hasta desembolso"],
      examples: [
        "Anticipo de facturas a 30/60/90 días con proceso digital y sin CIRBE.",
        "Confirming proveedor con mejora de plazo y coste.",
        "Línea de pagarés con respuesta en 24h.",
      ],
    },
    {
      id: "alternative",
      icon: Wallet,
      title: "Financiación alternativa",
      description:
        "Estructuras flexibles con partners líderes (Finalbion, Novicap, Fiduciam, JB Capital Markets). Respuesta <24h.",
      benefits: ["No CIRBE", "Sin avales personales", "Pagos OMF"],
      examples: [
        "Financiación de circulante sin impacto en CIRBE.",
        "Descuento de pagarés y certificaciones.",
        "Anticipo de sentencias y pagos AAPP.",
      ],
    },
    {
      id: "investment",
      icon: Building,
      title: "Inversión inmobiliaria",
      description:
        "Metodología de análisis y apalancamiento con foco en rentabilidad sostenible.",
      benefits: ["Selección de activos", "Gestión integral", "Experiencia de huésped (Airbnb)"],
      examples: [
        "Análisis de rentabilidad con modelo de flujos.",
        "Estructuración de financiación para compra.",
        "Optimización de ingresos con gestión profesional.",
      ],
    },
  ];

  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  return (
    <section id="servicios" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary mb-4">
            Qué hago
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluciones financieras e inversión inmobiliaria con enfoque en resultados medibles
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-card rounded-xl p-8 shadow-md hover:shadow-xl transition-all animate-fade-up border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-6">
                  <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-poppins text-xl font-semibold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-3 mb-6">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="font-inter text-sm text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Accordion
                  type="single"
                  collapsible
                  value={expandedCard === service.id ? service.id : undefined}
                  onValueChange={(value) => setExpandedCard(value || null)}
                >
                  <AccordionItem value={service.id} className="border-none">
                    <AccordionTrigger className="font-inter text-sm text-accent hover:text-accent/80 py-2">
                      Saber más
                    </AccordionTrigger>
                    <AccordionContent className="space-y-2 pt-2">
                      {service.examples.map((example, idx) => (
                        <p key={idx} className="font-inter text-sm text-muted-foreground">
                          • {example}
                        </p>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
