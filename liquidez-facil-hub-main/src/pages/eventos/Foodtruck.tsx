import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackBar from "@/components/Backbar";
import { Button } from "@/components/ui/button";
import BrandedLoader from "@/components/BrandedLoader";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const gmail = (to: string, subject?: string, body?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${subject ? `&su=${encodeURIComponent(subject)}` : ""}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export default function Foodtruck() {
  // Paleta A Fuego: crema + óxido
  const bg = "#FAF3E8";
  const accent = "#C84A2E";     // óxido
  const accentDark = "#9E3821";

  const to = "r.garciadiazp@gmail.com";
  const subject = "Propuesta evento – FoodTruck «A Fuego sobre Ruedas»";
  const body = `Hola Rubén,

Me interesa un FoodTruck «A Fuego sobre Ruedas»:

- Fecha y ciudad:
- Aforo estimado:
- Tipo de carta:
- ¿Necesita branding?:
- Presupuesto aprox.:

Gracias.`;

  return (
    <div style={{ background: bg }}>
          <BrandedLoader
      logoSrc="/foodtruck-hero.jpg"
      bg="#FAF3E8"
      ringColor="#C84A2E"
      duration={700}
    />
      <Navbar />


      {/* HERO con logo + imagen */}
      <section className="pt-20">
              <BackBar />
        <div className="container mx-auto px-4">
          <div className="relative max-w-6xl mx-auto overflow-hidden rounded-2xl border border-border">
            <img src="/foodtruck-2.jpg" alt="A Fuego sobre Ruedas" className="w-full h-[42vh] md:h-[48vh] object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,.45)] via-transparent to-transparent" />
            <img
              src="/foodtruck-hero.jpg"
              alt="A Fuego sobre Ruedas"
              className="absolute left-4 top-4 h-14 md:h-16 drop-shadow"
            />
          </div>
        </div>
      </section>

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold" style={{ color: accent }}>
            A Fuego sobre Ruedas
          </h1>
          <p className="font-inter text-muted-foreground mt-3">
            FoodTruck <em>white-label</em> para eventos privados y de marca. Nos encargamos de concepto,
            carta, permisos, operación y personal. Cocina alegre, directa y sabrosa.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {["Concepto y carta a medida","Permisos y logística","Operación completa (cocina + sala)"].map(t => (
              <div key={t} className="rounded-xl border bg-card p-4 font-inter text-sm" style={{ borderColor: `${accent}33` }}>
                {t}
              </div>
            ))}
          </div>

          {/* Galería simple (placeholders) */}
          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            {["foodtruck-1.jpg","foodtruck-2.jpg","foodtruck-3.jpg"].map(f => (
              <div key={f} className="rounded-xl overflow-hidden border" style={{ borderColor: `${accent}33` }}>
                <img src={`/${f}`} alt="foodtruck" className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="font-medium" style={{ backgroundColor: accent, color: "#fff" }}>
              <a href={gmail("r.garciadiazp@gmail.com", subject, body)} target="_blank" rel="noopener noreferrer">
                Pedir propuesta (Gmail)
              </a>
            </Button>

          </div>

          {/* Nota de marca */}
          <p className="font-inter text-xs mt-4" style={{ color: accentDark }}>
            Marca y estética adaptadas a «A Fuego sobre Ruedas». Podemos aplicar branding del cliente sobre el camión.
          </p>
        </div>
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}


