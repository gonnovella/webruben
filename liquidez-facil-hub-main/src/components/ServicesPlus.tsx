import { CalendarCheck, Home, LineChart, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ServicesPlus = () => {
  const navigate = useNavigate();

  const blocks = [
    {
      id: "eventos",
      icon: CalendarCheck,
      title: "Eventos",
      desc: "Gestión integral y experiencias gastronómicas.",
      items: [
        "Gestión y planificación de eventos",
        "Servicios de corte de jamón",
        "Diseño a medida de Food Trucks",
        "Menús de chefs a domicilio",
      ],
      onClick: () => navigate("/eventos"),
    },
    {
      id: "inmobiliario",
      icon: Home,
      title: "Inmobiliaria",
      desc: "Proyectos llave en mano y rentabilidad del activo.",
      items: [
        "Gestión de proyectos, diseño y reformas integrales",
        "Cambios de uso de local",
        "Gestión de alquileres",
        "Diseño de festivales y eventos",
        "Catering español y arroces a domicilio",
      ],
      onClick: () => navigate("/inmobiliaria"),
    },
    {
      id: "growth",
      icon: LineChart,
      title: "Inversión y crecimiento",
      desc: "Marca personal, finanzas y portfolios a medida.",
      items: [
        "Marca personal y storytelling",
        "CV + carta de presentación",
        "Web personal (desarrollo)",
        "Bases de datos a medida",
        "Carteras por perfil de riesgo",
        "Finanzas personales y compra de vivienda",
        "Oratoria y hablar en público",
      ],
      onClick: () => navigate("/finanzas"),
    },
  ];

  return (
    <section id="servicios" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary">Servicios</h2>
          <p className="font-inter text-muted-foreground mt-3">
            Soluciones prácticas para eventos, real estate y crecimiento financiero-personal.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {blocks.map(({ id, icon: Icon, title, desc, items, onClick }) => (
            <button
              key={id}
              onClick={onClick}
              className="text-left rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-xl bg-accent/15 flex items-center justify-center">
                  <Icon className="text-accent" size={20} />
                </div>
                <h3 className="font-poppins text-xl font-semibold">{title}</h3>
              </div>
              <p className="font-inter text-sm text-muted-foreground mb-4">{desc}</p>
              <ul className="space-y-2">
                {items.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <CheckCircle size={16} className="mt-1 text-accent" />
                    <span className="font-inter text-sm">{t}</span>
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium hover:opacity-95">
            Cuéntame tu idea y te propongo un plan
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesPlus;
