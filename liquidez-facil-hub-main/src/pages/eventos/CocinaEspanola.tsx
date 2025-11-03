import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackBar from "@/components/Backbar";
import BrandedLoader from "@/components/BrandedLoader";
import { Button } from "@/components/ui/button";
import { ExternalLink, Utensils, Sparkles, Salad } from "lucide-react";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const gmail = (to: string, subject?: string, body?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${subject ? `&su=${encodeURIComponent(subject)}` : ""}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export default function CocinaEspanola() {
  // Paleta basada en el logo de La Fábrica del Arroz
  const bg = "#FFF9ED";          // crema cálido
  const orange = "#FF7A00";      // naranja vivo (cta/acentos)
  const yellow = "#FFC200";      // azafrán
  const dark = "#171717";        // texto principal

  const to = "r.garciadiazp@gmail.com";
  const subject = "Propuesta evento – Cocina española a domicilio (arroces)";
  const body = `Hola Rubén,

Me interesa un servicio de cocina española a domicilio (arroces):

- Fecha y ciudad:
- Nº de comensales:
- Tipo de arroz (paella, senyoret, negro, fideuà…):
- Servicio de sala / menaje (sí/no):
- Presupuesto aproximado:

Gracias.`;

  return (
    <div style={{ background: bg }}>
      {/* Loader de marca */}
      <BrandedLoader
        logoSrc="/fabrica-arroz.svg"
        bg={bg}
        ringColor={orange}
        duration={700}
      />

      <Navbar />


      {/* HERO */}
      <section className="pt-20">
              <BackBar />
        <div className="container mx-auto px-4">
          <div className="relative max-w-6xl mx-auto overflow-hidden rounded-2xl border" style={{ borderColor: "#00000014" }}>
            <img
              src="/española-3"
              alt="Cocina española a domicilio"
              className="w-full h-[42vh] md:h-[50vh] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <img
              src="/fabrica-arroz.svg"
              alt="La Fábrica del Arroz"
              className="absolute left-4 top-4 h-10 md:h-12 drop-shadow"
            />
          </div>
        </div>
      </section>

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold" style={{ color: dark }}>
            Cocina española a domicilio · Arroces y más
          </h1>
          <p className="font-inter text-muted-foreground mt-3">
            Arroces al punto, <em>showcooking</em> y servicio de sala opcional. Llevamos la cocina
            española a tu evento con una propuesta clara: sabor, timing y cero fricciones.
          </p>

          {/* Píldoras de valor */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <InfoCard
              icon={<Utensils className="w-5 h-5" />}
              title="Arroces a medida"
              text="Paella clásica, senyoret, negro, verduras, caldoso o fideuà. Ingredientes de calidad y sofritos de base."
              accent={orange}
            />
            <InfoCard
              icon={<Sparkles className="w-5 h-5" />}
              title="Showcooking"
              text="Cocinado in situ con montaje limpio. Opción de solo entrega caliente y emplatado."
              accent={orange}
            />
            <InfoCard
              icon={<Salad className="w-5 h-5" />}
              title="Servicio completo"
              text="Sala, menaje y bebida a demanda. Propuesta cerrada con tiempos claros."
              accent={orange}
            />
          </div>

          {/* Galería (sustituye las imágenes por las reales si quieres) */}
          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            {["española-1.png","española-2.png","española-3.png"].map((f) => (
              <div key={f} className="rounded-xl overflow-hidden border" style={{ borderColor: "#00000014" }}>
                <img src={`/${f}`} alt="cocina española" className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="font-medium" style={{ backgroundColor: orange, color: "#fff" }}>
              <a
                href={gmail(to, subject, body)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir propuesta (Gmail)
              </a>
            </Button>


            {/* Enlace a la web externa */}
            <Button asChild variant="secondary" className="font-medium">
              <a
                href="https://lafabricadelarroz.es/paellas-a-domicilio/"
                target="_blank" rel="noopener noreferrer"
              >
                Visitar La Fábrica del Arroz <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </Button>
          </div>

          {/* Nota de marca */}
          <p className="font-inter text-xs mt-4" style={{ color: dark, opacity: 0.7 }}>
            Estética adaptada a La Fábrica del Arroz (colores azafrán y naranja). Servicio operado en colaboración.
          </p>
        </div>
      </main>
<ScrollToTopButton />
      <Footer />
    </div>
  );
}

/** Tarjeta informativa reutilizable */
function InfoCard({
  icon, title, text, accent
}: { icon: React.ReactNode; title: string; text: string; accent: string }) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm" style={{ borderColor: `${accent}33` }}>
      <div className="inline-flex items-center justify-center rounded-lg" style={{ background: `${accent}1a`, color: accent, padding: "8px" }}>
        {icon}
      </div>
      <h3 className="font-poppins text-lg font-semibold mt-3">{title}</h3>
      <p className="font-inter text-sm text-muted-foreground mt-1">{text}</p>
    </div>
  );
}
