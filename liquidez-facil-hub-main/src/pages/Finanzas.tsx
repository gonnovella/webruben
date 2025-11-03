import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import TextCarousel, { Testimonial } from "@/components/TextCarousel";
import { Linkedin, PlayCircle, ExternalLink } from "lucide-react";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import FinanceServices from "@/components/FinanceServices"; // 👈 nuevo

const gmail = (to: string, subject?: string, body?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${
    subject ? `&su=${encodeURIComponent(subject)}` : ""
  }${body ? `&body=${encodeURIComponent(body)}` : ""}`;

const mailto = (to: string, subject?: string, body?: string) =>
  `mailto:${to}${
    subject || body ? "?" : ""
  }${subject ? `subject=${encodeURIComponent(subject)}` : ""}${
    subject && body ? "&" : ""
  }${body ? `body=${encodeURIComponent(body)}` : ""}`;

const Finanzas = () => {
  const reviews: Testimonial[] = [
    { name: "David Pinar",  text: "Muy buena atención. Rubén García llevó nuestra operación y consiguió un buen resultado.", meta: "Google Reviews" },
    { name: "Nuria Muriel", text: "Son rápidos, resolutivos y se ocupan de todo. Muy buena experiencia.", meta: "Google Reviews" },
    { name: "Xavier Cebrián", text: "Agradezco el trato recibido en las operaciones financieras realizadas. Ojalá seguir trabajando el próximo año.", meta: "Google Reviews" },
    { name: "Juliana Barriuso", text: "Muy buen servicio por parte de Rubén, siempre amable y profesional. ¡Recomendable!", meta: "Google Reviews" },
    { name: "Ramón Rodríguez", text: "Excelente servicio, muy útil para conseguir financiamiento de deudas.", meta: "Google Reviews" },
  ];

  const videos = [
    {
      title: "Novedades AutoBaeqs / Autocar (IDF All Financing)",
      url: "https://www.linkedin.com/posts/idf-all-financing_novedades-autobaeqs-autocar-ugcPost-7256620684947169280-U1Jz/?utm_medium=ios_app&rcm=ACoAACIRLGYBNpp5Ncijb-FY7EFrbLZabIoTV_0&utm_source=social_share_send&utm_campaign=copy_link",
      note: "Resumen práctico de financiación para automoción.",
    },
    {
      title: "Una mañana en 1 minuto",
      url: "https://www.linkedin.com/posts/ruben-garciamiguel-diazplaza-consultorareacorporativa_una-ma%C3%B1ana-resumida-en-1-minuto-hoy-activity-7214232380159500292-AUt0/?utm_medium=ios_app&rcm=ACoAACIRLGYBNpp5Ncijb-FY7EFrbLZabIoTV_0&utm_source=social_share_send&utm_campaign=copy_link",
      note: "Operativa real: llamadas, diagnóstico y cierres.",
    },
    {
      title: "Financiación alternativa para maquinaria (IDF)",
      url: "https://www.linkedin.com/posts/idf-all-financing_financiaciaejn-financiacionalternativa-maquinaria-ugcPost-7195689125264449537-D9oB/?utm_medium=ios_app&rcm=ACoAACIRLGYBNpp5Ncijb-FY7EFrbLZabIoTV_0&utm_source=social_share_send&utm_campaign=copy_link",
      note: "Liquidez rápida para CAPEX y crecimiento.",
    },
  ];

  // Savia email preset
  const saviaTo = "rgarciamiguel@saviafinanciacion.com";
  const saviaSubject = "Consulta – Savia Financiación (circulante)";
  const saviaBody = `Hola Rubén,

Quiero una valoración rápida de una operación de circulante.

Datos:
- Empresa:
- Tipo de operación (pagarés/facturas/AAPP/proveedores...):
- Importe aproximado:

Gracias.`;

  return (
    <div>
      <Navbar />
      <main className="pt-20">
        {/* HERO */}
        <section className="relative">
          <div className="absolute inset-0 -z-10">
            <img src="/finance-hero.jpg" alt="Finanzas" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="container mx-auto px-4">
            <div className="min-h-[48vh] md:min-h-[56vh] flex items-center">
              <div className="max-w-3xl text-white">
                <h1 className="font-poppins text-3xl md:text-5xl font-bold">Finanzas claras. Resultados rápidos.</h1>
                <p className="font-inter mt-4 opacity-90">
                  Asesoramiento y operación para <strong>hipotecas</strong>, <strong>planificación financiera</strong> e <strong>inversión</strong>.
                  Intermediación con red de colaboradores y tiempos cortos.
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  <span className="px-3 py-1 rounded-full bg-white/15 text-sm">Hipotecas</span>
                  <span className="px-3 py-1 rounded-full bg-white/15 text-sm">Planificación</span>
                  <span className="px-3 py-1 rounded-full bg-white/15 text-sm">Inversión</span>
                  <span className="px-3 py-1 rounded-full bg-white/15 text-sm">Reformas con ROI</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SAVIA */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="font-poppins text-2xl md:text-3xl font-bold text-primary">Savia Financiación — Circulante sin CIRBE</h2>
                <p className="font-inter text-muted-foreground mt-3">
                  Filial de JB Capital Markets especializada en <strong>financiación alternativa y de circulante</strong> para
                  empresas, pymes y autónomos. Respuesta &lt; 24h, <strong>sin impacto en CIRBE</strong> y tramitación digital.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                  <div className="rounded-xl border border-border p-4">
                    <h3 className="font-semibold">Productos</h3>
                    <ul className="list-disc ml-5 mt-2 space-y-1 text-sm">
                      <li>Descuento de pagarés y facturas</li>
                      <li>Certificaciones públicas y AAPP</li>
                      <li>Líneas de pago a proveedores</li>
                      <li>Anticipos de sentencias</li>
                      <li>Financiación a proveedores de comunidades</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <h3 className="font-semibold">Ventajas</h3>
                    <ul className="list-disc ml-5 mt-2 space-y-1 text-sm">
                      <li>No computa en CIRBE</li>
                      <li>Sin productos vinculados ni avales</li>
                      <li>Proceso 100% digital y personalizado</li>
                      <li>Pago por transferencia OMF</li>
                      <li>Gestor dedicado</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="hero" className="font-medium" title="Abrir en Gmail">
                    <a href={gmail(saviaTo, saviaSubject, saviaBody)} target="_blank" rel="noopener noreferrer">
                      Solicitar valoración Savia
                    </a>
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-border">
                <img src="/savia-torres.jpg" alt="Madrid • Savia" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* 🔥 HIPOTECAS / PLANIFICACIÓN / INVERSIÓN */}
        <FinanceServices />

        {/* VÍDEOS LINKEDIN */}
        <section className="py-14 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="mb-6 text-center">
              <h3 className="font-poppins text-2xl font-semibold text-primary">Vídeos (LinkedIn)</h3>
              <p className="font-inter text-sm text-muted-foreground mt-1">Píldoras rápidas de operativa y casos reales.</p>
            </div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
              {videos.map((v) => (
                <a
                  key={v.url}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-all"
                  title="Ver en LinkedIn"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 text-[#0A66C2]">
                      <Linkedin className="w-5 h-5" />
                      <span className="text-xs font-medium">LinkedIn</span>
                    </div>
                    <PlayCircle className="w-5 h-5 opacity-70 group-hover:opacity-100" />
                  </div>
                  <h4 className="font-poppins text-base font-semibold mt-3">{v.title}</h4>
                  <p className="font-inter text-sm text-muted-foreground mt-1">{v.note}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm text-primary">
                    Ver en LinkedIn <ExternalLink className="w-4 h-4" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section className="py-14 bg-white">
          <div className="container mx-auto px-4">
            <div className="mb-6 text-center">
              <h3 className="font-poppins text-2xl font-semibold text-primary">Testimonios</h3>
              <p className="font-inter text-sm text-muted-foreground mt-1">Selección de opiniones reales (Google Reviews).</p>
            </div>

            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
              <TextCarousel items={reviews.slice(0, 3)} />
              <TextCarousel items={reviews.slice(3)} />
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="font-poppins text-2xl font-semibold">¿Hacemos números?</h3>
              <p className="font-inter text-muted-foreground mt-2">Valoración inicial sin coste y con pasos claros.</p>
              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                <Button asChild variant="hero">
                  <a
                    href={gmail("r.garciadiazp@gmail.com", "Consulta de finanzas – Rubén", `Hola Rubén,

Quisiera comentar mi caso (hipoteca/planificación/inversión).

Resumen:
- Situación:
- Objetivo:
- Teléfono y mejor horario:

Gracias.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Hablar con Rubén (Gmail)
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

export default Finanzas;
