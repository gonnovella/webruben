import { Search, FileText, Handshake } from "lucide-react";

const Process = () => {
  const steps = [
    {
      icon: Search,
      title: "Diagnóstico 15'",
      description: "Entiendo tu caso y la vía más corta a liquidez.",
    },
    {
      icon: FileText,
      title: "Estructura y documentación",
      description: "Montamos la operación con lo justo y necesario.",
    },
    {
      icon: Handshake,
      title: "Acompañamiento",
      description: "Te llevo de la mano hasta el desembolso.",
    },
  ];

  return (
    <section id="proceso" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary mb-4">
            Cómo trabajo
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso claro y directo, del primer contacto al desembolso
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Connection Line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[calc(50%+2rem)] w-[calc(100%-2rem)] h-0.5 bg-accent/30 z-0" />
                )}

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mb-6 border-4 border-background shadow-lg">
                    <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold mb-4">
                    {index + 1}
                  </div>
                  <h3 className="font-poppins text-xl font-semibold text-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="font-inter text-sm text-muted-foreground max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
