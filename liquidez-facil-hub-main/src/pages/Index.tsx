import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroPerson from "@/components/HeroPerson";
import AboutRich from "@/components/AboutRich";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const Index = () => {
  const navigate = useNavigate();

  const blocks = [
    {
      id: "finanzas",
      title: "Finanzas",
      summary: "Asesoramiento y operación para decisiones claras y rápidas.",
      features: ["Asesoramiento & planificación", "Hipotecas (intermediación)", "Inversión", "Reformas con ROI", "Testimonios"],
      cta: "Entrar en Finanzas",
      onClick: () => navigate("/finanzas"),
    },
    {
      id: "eventos",
      title: "Eventos",
      summary: "Producción integral white-label: idea, carta, equipo y servicio.",
      features: ["FoodTruck a medida", "Cocina española a domicilio", "Cortador de jamón", "Cocina de autor", "Packs y galería"],
      cta: "Entrar en Eventos",
      onClick: () => navigate("/eventos"),
    },
    {
      id: "inmobiliaria",
      title: "Inmobiliaria",
      summary: "Gestión profesional de alojamientos y mejora de activos.",
      features: ["Gestión integral (Airbnb)", "Portfolio con fotos y reviews", "Ocupación y revenue", "Antes / Después", "FAQs"],
      cta: "Entrar en Inmobiliaria",
      onClick: () => navigate("/inmobiliaria"),
    },
  ];

  return (
    <div>
      <Navbar />
      <main className="pt-20">
        {/* HERO con foto */}
        <HeroPerson />

        {/* DISTRIBUIDOR DE VERTICALES */}
        <section id="apartados" className="py-14">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary">¿Qué necesitas?</h2>
              <p className="font-inter text-muted-foreground mt-3">
                Tres caminos, una forma de trabajar: diagnóstico rápido, propuesta clara y cierre acompañado.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {blocks.map((b) => (
                <div key={b.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-poppins text-xl font-semibold">{b.title}</h3>
                  <p className="font-inter text-sm text-muted-foreground mt-2">{b.summary}</p>

                  <div className="mt-5">
                    <p className="font-inter text-xs uppercase tracking-wide text-muted-foreground mb-3">
                      Dentro encontrarás:
                    </p>
                    <ul className="space-y-2">
                      {b.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-accent" />
                          <span className="font-inter text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={b.onClick}
                      className="w-full rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:opacity-95"
                    >
                      {b.cta}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE MÍ + TRAYECTORIA */}
        <AboutRich />
        <Timeline />

        {/* CONTACTO */}
        <Contact />
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

export default Index;
