import { ChefHat, Truck, Swords, CalendarDays } from "lucide-react";

const Events = () => {
  const cards = [
    {
      icon: CalendarDays,
      title: "Gestión y planificación de eventos",
      text:
        "Dirección completa: presupuesto, proveedores, timings y coordinación on-site.",
    },
    {
      icon: Swords, // lo uso como cuchillos jamonero (no hay icon jamón)
      title: "Servicios de corte de jamón",
      text: "Cortadores profesionales, emplatado premium y degustación guiada.",
    },
    {
      icon: Truck,
      title: "Diseño a medida de Food Trucks",
      text:
        "Concepto, identidad visual y carta a medida. Producción y puesta en marcha.",
    },
    {
      icon: ChefHat,
      title: "Menús de chefs a domicilio",
      text:
        "Experiencias privadas: menús cerrados, maridajes y personal de sala.",
    },
  ];

  return (
    <section id="eventos" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary">
            Eventos
          </h2>
          <p className="font-inter text-muted-foreground mt-3">
            Producción, gastronomía y diseño: lo llevamos de idea a realidad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="h-10 w-10 rounded-xl bg-accent/15 flex items-center justify-center mb-4">
                <Icon className="text-accent" size={20} />
              </div>
              <h3 className="font-poppins text-lg font-semibold mb-2">
                {title}
              </h3>
              <p className="font-inter text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        {/* CTA secundaria */}
        <div className="text-center mt-10">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-medium hover:bg-accent/10"
          >
            Pide una propuesta de evento
          </a>
        </div>
      </div>
    </section>
  );
};

export default Events;
