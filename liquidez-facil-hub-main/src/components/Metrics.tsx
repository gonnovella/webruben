import { Euro, Users, Briefcase } from "lucide-react";

const Metrics = () => {
  const metrics = [
    {
      icon: Euro,
      value: "+12M €",
      label: "en financiación gestionada",
    },
    {
      icon: Users,
      value: "+500",
      label: "empresas asesoradas",
    },
    {
      icon: Briefcase,
      value: "Múltiples",
      label: "Industria · Retail · Servicios · AAPP",
    },
  ];

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon className="w-10 h-10 mb-4 text-accent" />
                <div className="font-poppins text-3xl md:text-4xl font-bold mb-2">
                  {metric.value}
                </div>
                <div className="font-inter text-sm opacity-90">{metric.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
