import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackBar from "@/components/Backbar";
import { Button } from "@/components/ui/button";
import BrandedLoader from "@/components/BrandedLoader";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const gmail = (to: string, subject?: string, body?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${subject ? `&su=${encodeURIComponent(subject)}` : ""}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export default function CocinaAutor() {
  // Paleta Álvaro Alonso: negro + dorado
  const bg = "#0B0B0B";
  const gold = "#C4A968";
  const text = "#EDE7D6";

  const subject = "Propuesta evento – Cocina de autor (Álvaro Alonso)";
  const body = `Hola Rubén,

Busco una experiencia de cocina de autor:

- Fecha y ciudad:
- Nº de personas:
- Preferencias culinarias:
- Maridaje (sí/no):
- Servicio de sala (sí/no):

Gracias.`;

  return (
    <div style={{ background: bg }}>
      <BrandedLoader
      logoSrc="/autor-hero.jpg"
      bg="#0B0B0B"
      ringColor="#C4A968"
      duration={700}
    />
      <Navbar />
      {/* HERO oscuro con logo */}
      <section className="pt-20">
              <BackBar />

        <div className="container mx-auto px-4">
          <div className="relative max-w-6xl mx-auto overflow-hidden rounded-2xl border" style={{ borderColor: "#1f1f1f" }}>
            <img src="/platos-hero.png" alt="Cocina de autor" className="w-full h-[42vh] md:h-[50vh] object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <img src="/hero-autor.png" alt="Álvaro Alonso" className="absolute left-4 top-4 h-12 md:h-14" />
          </div>
        </div>
      </section>

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold" style={{ color: gold }}>
            Cocina de autor · Álvaro Alonso
          </h1>
          <p className="font-inter mt-3" style={{ color: text }}>
            Menús personalizados con propuesta gastronómica propia. Chef, equipo y sala para una experiencia privada completa.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {["Diseño de menú a medida","Maridajes y servicio de sala","Montaje en espacio privado"].map(t => (
              <div key={t} className="rounded-xl bg-[#121212] border p-4 font-inter text-sm" style={{ borderColor: "#242424", color: text }}>
                {t}
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            {["autor-1.png","autor-2.png","autor-3.png"].map(f => (
              <div key={f} className="rounded-xl overflow-hidden border" style={{ borderColor: "#242424" }}>
                <img src={`/${f}`} alt="autor" className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="font-medium" style={{ backgroundColor: gold, color: "#121212" }}>
              <a href={gmail("r.garciadiazp@gmail.com", subject, body)} target="_blank" rel="noopener noreferrer">
                Pedir propuesta (Gmail)
              </a>
            </Button>

          </div>
        </div>
      </main>
            <ScrollToTopButton />   {/* 👈 añadido aquí */}

      <Footer />
    </div>
  );
}