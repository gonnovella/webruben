// src/pages/Inmobiliaria.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarouselCard from "@/components/CarouselCard";
import { Star, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollToTopButton from "@/components/ScrollToTopButton";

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

const EMAIL = "r.garciadiazp@gmail.com";
// 🔗 Sustituye por la URL real del perfil Airbnb de Rubén
const AIRBNB_URL = "https://www.airbnb.es/users/profile/1463872293515082086?previous_page_name=PdpHomeMarketplace";

function emailForProperty(title: string) {
  const subject = `Interés en alojamiento – ${title}`;
  const body = `Hola Rubén,

Estoy interesado en el alojamiento "${title}".

Detalles:
- Fechas aproximadas:
- Nº de huéspedes:
- Motivo del viaje (opcional):
- Dudas o peticiones:

Gracias.`;
  return { subject, body };
}

const Inmobiliaria = () => {
  return (
    <div>
      <Navbar />
      <main className="pt-24">
        {/* PERFIL AIRBNB / CARTA */}
        <section className="py-10 bg-secondary/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-white rounded-2xl shadow-sm border border-border p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary/10 shadow-md flex-shrink-0">
                <img
                  src="/ruben.jpg"
                  alt="Rubén García Miguel"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full">
                <h2 className="font-poppins text-2xl font-bold text-primary">Rubén</h2>
                <p className="font-inter text-sm text-muted-foreground mb-3">
                  Superanfitrión · Consultor financiero · 2 años de experiencia
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    4.95 ★ Valoración (59 evaluaciones)
                  </div>
                  <span>·</span>
                  <span>Nacido en los 90</span>
                  <span>·</span>
                  <span>Mascotas: Peces 🐠</span>
                </div>

                <p className="font-inter text-[15px] leading-relaxed text-gray-700">
                  Siempre he creído que un buen alojamiento no es solo un sitio para dormir, sino un lugar
                  donde sentirse bien, cómodo y en paz, llamado <strong>hogar</strong>. Mi objetivo es
                  ofrecer una experiencia cercana, cálida y humana. Estoy a tu disposición para lo que
                  necesites. Bienvenido a tu hogar lejos de casa.
                </p>

                <div className="mt-4">
                  <Button asChild variant="outline" className="font-medium">
                    <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer">
                      Ver perfil en Airbnb <ExternalLink className="w-4 h-4 ml-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN DE ALOJAMIENTOS */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="font-poppins text-3xl md:text-5xl font-bold text-primary">
              Alojamientos con reviews y ocupación reales.
            </h1>
            <p className="font-inter text-muted-foreground mt-4 max-w-2xl">
              Gestión integral para propietarios e inversores: anuncio, pricing dinámico,
              check-in/out, limpieza y atención al huésped.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {[
                {
                  title: "Habitación privada doble a 25 minutos del centro – 4.96★",
                  subtitle: "1 dormitorio · 1 cama · 1 baño compartido",
                  meta: "1 viajero",
                  images: ["airbnb1-1.png","airbnb1-2.jpg","airbnb1-3.jpg"],
                },
                {
                  title: "Habitación doble con baño privado 25min del centro – 4.8★",
                  subtitle: "1 dormitorio · 1 cama · 1 baño privado",
                  meta: "2 viajeros",
                  images: ["airbnb2-1.png","airbnb2-2.png","airbnb2-3.png"],
                },
                {
                  title: "Habitación a 25 min del centro – 4.91★",
                  subtitle: "1 dormitorio · 1 cama · 1 baño compartido",
                  meta: "1 viajero",
                  images: ["/airbnb3-1.jpg","/airbnb3-2.jpg"],
                },
              ].map((p) => {
                const { subject, body } = emailForProperty(p.title);
                const gmailHref = gmail(EMAIL, subject, body);
                const mailHref = mailto(EMAIL, subject, body);
                return (
                  <CarouselCard
                    key={p.title}
                    title={p.title}
                    subtitle={p.subtitle}
                    meta={p.meta}
                    images={p.images}
                    // 👇 CTAs de email (Gmail + fallback)
                    ctaLabel="Consultar disponibilidad"
                    ctaGmailHref={gmailHref}
                    ctaMailHref={mailHref}
                  />
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

export default Inmobiliaria;
