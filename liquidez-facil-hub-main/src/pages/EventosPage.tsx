import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const EventosPage = () => {
  return (
    <div>
      <Navbar />
      <main className="pt-20">
        {/* HERO alegre + pro */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-600/20 via-fuchsia-500/10 to-amber-400/20" />
          <div className="container mx-auto px-4">
            <div className="py-14 md:py-18 text-center">
              <h1 className="font-poppins text-3xl md:text-5xl font-bold text-primary">
                Eventos que funcionan y se disfrutan
              </h1>
              <p className="font-inter text-muted-foreground mt-4 max-w-3xl mx-auto">
                Producción integral <em>white-label</em>: idea, carta, equipo, permisos y servicio.
                Tú disfrutas; nosotros lo hacemos rodar sin fricciones.
              </p>
            </div>
          </div>
        </section>

        {/* GRID 2x2 con ancho contenido en desktop */}
         <section className="py-10">
          <div className="container mx-auto px-4">
            {/* Limita ancho total en desktop para que no “estire” */}
            <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-6 lg:gap-8">
              <EventCard
                to="/eventos/foodtruck"
                title="FoodTruck a medida"
                subtitle="Diseño, carta y operación para marcas y privados"
                image="foodtruck-hero.jpg"
              />
              <EventCard
                to="/eventos/cocina-espanola"
                title="Cocina española a domicilio"
                subtitle="Arroces, showcooking y servicio de sala"
                image="/fabrica-arroz.svg"
              />
              <EventCard
                to="/eventos/cortador-jamon"
                title="Cortador de jamón"
                subtitle="Corte en directo y emplatado premium"
                image="jamon-hero.png"
              />
              <EventCard
                to="/eventos/cocina-autor"
                title="Cocina de autor"
                subtitle="Experiencias privadas y menús personalizados"
                image="autor-hero.jpg"
              />
            </div>
          </div>
        </section>

        {/* INFO general */}
        <section className="py-14 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
              <InfoCard title="Producción completa" items={["Concepto y presupuesto","Carta/menú y proveedores","Permisos y logística"]}/>
              <InfoCard title="Equipo & servicio" items={["Chef/cortador y personal de sala","Menaje y montaje","Coordinación on-site"]}/>
              <InfoCard title="Cierre sin fricciones" items={["Facturación clara","Timing pactado","Soporte post-evento"]}/>
            </div>
          </div>
        </section>
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

const InfoCard = ({ title, items }: { title: string; items: string[] }) => (
  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
    <h3 className="font-poppins text-lg font-semibold">{title}</h3>
    <ul className="mt-3 space-y-2">
      {items.map((t) => (
        <li key={t} className="font-inter text-sm">• {t}</li>
      ))}
    </ul>
  </div>
);

export default EventosPage;
