import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackBar from "@/components/Backbar";
import { Button } from "@/components/ui/button";
import BrandedLoader from "@/components/BrandedLoader";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const gmail = (to: string, subject?: string, body?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${subject ? `&su=${encodeURIComponent(subject)}` : ""}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export default function CortadorJamon() {
  // Paleta Manu Espada: crema + burdeos + dorado
  const bg = "#FBF6EE";
  const wine = "#7B1E1E";
  const gold = "#D0A86E";

  const subject = "Propuesta evento – Cortador de jamón (Manu Espada)";
  const body = `Hola Rubén,

Quiero contar con un cortador de jamón:

- Fecha y ciudad:
- Nº de personas:
- Tipo de jamón (si ya lo tienes):
- Emplatado y degustación guiada (sí/no):

Gracias.`;

  return (
    <div style={{ background: bg }}>
       <BrandedLoader
      logoSrc="/jamon-hero.png"
      bg="#FBF6EE"
      ringColor="#7B1E1E"
      duration={700}
    />
      <Navbar />

      {/* HERO con logo + imagen */}
      <section className="pt-20">
              <BackBar />

        <div className="container mx-auto px-4">
          <div className="relative max-w-6xl mx-auto overflow-hidden rounded-2xl border" style={{ borderColor: `${wine}30` }}>
            <img src="/jamon-hero.png" alt="Cortador de jamón" className="w-full h-[42vh] md:h-[48vh] object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <img src="/jamon-hero.png" alt="Manu Espada" className="absolute left-4 top-4 h-14 md:h-16 drop-shadow" />
          </div>
        </div>
      </section>

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold" style={{ color: wine }}>
            Cortador de jamón · Manu Espada
          </h1>
          <p className="font-inter text-muted-foreground mt-3">
            Servicio profesional con corte en directo, emplatado premium y asesoría en selección de piezas.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {["Corte en directo y emplatado","Degustación guiada opcional","Asesoría de piezas y cantidades"].map(t => (
              <div key={t} className="rounded-xl border bg-card p-4 font-inter text-sm" style={{ borderColor: `${wine}33` }}>
                {t}
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            {["jamon-1.png","jamon-2.png","jamon-3.png"].map(f => (
              <div key={f} className="rounded-xl overflow-hidden border" style={{ borderColor: `${wine}33` }}>
                <img src={`/${f}`} alt="jamón" className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="font-medium" style={{ backgroundColor: wine, color: "#fff" }}>
              <a href={gmail("r.garciadiazp@gmail.com", subject, body)} target="_blank" rel="noopener noreferrer">
                Pedir propuesta (Gmail)
              </a>
            </Button>

          </div>

          <p className="font-inter text-xs mt-4" style={{ color: wine }}>
            Colores y estilo acordes a la identidad «Manu Espada».
          </p>
        </div>
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
