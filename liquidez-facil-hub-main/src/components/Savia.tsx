import { Check, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import skylineBG from "@/assets/madrid-skyline.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Savia = () => {
  const benefits = [
    "No CIRBE",
    "Sin productos vinculados ni avales personales",
    "Respuesta <24h",
    "Pago OMF",
    "Gestor dedicado",
  ];

  const products = [
    {
      id: "pagares",
      title: "Pagarés",
      description: "Descuento de pagarés con condiciones flexibles y sin impacto en CIRBE.",
    },
    {
      id: "facturas",
      title: "Facturas",
      description: "Anticipo de facturas comerciales con proceso 100% digital.",
    },
    {
      id: "certificaciones",
      title: "Certificaciones públicas",
      description: "Financiación de certificaciones de obras con AAPP.",
    },
    {
      id: "aapp",
      title: "Anticipo AAPP",
      description: "Anticipo de pagos pendientes de administraciones públicas.",
    },
    {
      id: "proveedores",
      title: "Pago a proveedores",
      description: "Soluciones de confirming y pago a proveedores con mejores condiciones.",
    },
    {
      id: "sentencias",
      title: "Anticipos de sentencias",
      description: "Anticipo de sentencias judiciales favorables.",
    },
    {
      id: "comunidades",
      title: "Financiación a proveedores de comunidades",
      description: "Financiación específica para proveedores de comunidades de propietarios.",
    },
  ];

  return (
    <section className="relative py-20">
  <div className="absolute inset-0 -z-10 overflow-hidden">
    <img src={skylineBG} alt="Cuatro Torres Madrid" className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
  </div>
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
         

          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-xl border border-border animate-fade-up">
             <div className="text-center mb-12 animate-fade-up">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary mb-4">
              Savia Financiación
            </h2>
            <p className="font-inter text-lg text-muted-foreground">
              Liquidez para empresas, pymes y autónomos
            </p>
          </div>
            <p className="font-inter text-base text-foreground leading-relaxed mb-8">
              <strong className="text-primary">Savia Financiación S.A.</strong>, filial de JB Capital Markets, está especializada en financiación alternativa y de circulante. Procesos ágiles, 100% digitales y sin impacto en CIRBE.
            </p>

            {/* Benefits */}
            <div className="mb-10">
              <h3 className="font-poppins text-xl font-semibold text-primary mb-6">
                Ventajas
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                      <Check className="w-4 h-4 text-accent" />
                    </div>
                    <span className="font-inter text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Products Accordion */}
            <div className="mb-10">
              <h3 className="font-poppins text-xl font-semibold text-primary mb-6">
                Productos
              </h3>
              <Accordion type="single" collapsible className="space-y-2">
                {products.map((product) => (
                  <AccordionItem
                    key={product.id}
                    value={product.id}
                    className="border border-border rounded-lg px-4 bg-background/50"
                  >
                    <AccordionTrigger className="font-inter text-sm font-medium hover:no-underline">
                      {product.title}
                    </AccordionTrigger>
                    <AccordionContent className="font-inter text-sm text-muted-foreground">
                      {product.description}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Contact Card */}
            <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
              <h3 className="font-poppins text-lg font-semibold text-primary mb-4">
                Contacto directo Savia
              </h3>
              <div className="space-y-3 mb-6">
                <p className="font-inter text-base font-semibold text-foreground">
                  Rubén García-Miguel Díaz-Plaza — Gestor Comercial
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href="tel:638253709"
                    className="flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Phone size={16} className="text-accent" />
                    638 253 709
                  </a>
                  <a
                    className="flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Mail size={16} className="text-accent" />
                    rgarciamiguel@saviafinanciacion.com
                  </a>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                    Calle Albasanz 12, Madrid
                  </div>
                </div>
              </div>
<div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
  {/* Gmail */}
  <a
    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${
      encodeURIComponent("rgarciamiguel@saviafinanciacion.com")
    }&su=${
      encodeURIComponent("Solicitud de valoración – Savia Financiación")
    }&body=${
      encodeURIComponent(
        `Hola Rubén,

Estoy interesado en recibir una valoración sobre una posible operación de financiación.

Detalles:
- Empresa:
- Tipo de operación:
- Importe aproximado:

Un saludo,`
      )
    }`}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-accent underline"
  >
    Abrir en Gmail
  </a>

  {/* Outlook.com / Hotmail */}
  <a
    href={`https://outlook.live.com/owa/?path=/mail/action/compose&to=${
      encodeURIComponent("rgarciamiguel@saviafinanciacion.com")
    }&subject=${
      encodeURIComponent("Solicitud de valoración – Savia Financiación")
    }&body=${
      encodeURIComponent(
        `Hola Rubén,

Estoy interesado en recibir una valoración sobre una posible operación de financiación.

Detalles:
- Empresa:
- Tipo de operación:
- Importe aproximado:

Un saludo,`
      )
    }`}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-accent underline"
  >
    Abrir en Outlook Web
  </a>

  {/* Office 365 / Outlook corporativo */}
  <a
    href={`https://outlook.office.com/mail/deeplink/compose?to=${
      encodeURIComponent("rgarciamiguel@saviafinanciacion.com")
    }&subject=${
      encodeURIComponent("Solicitud de valoración – Savia Financiación")
    }&body=${
      encodeURIComponent(
        `Hola Rubén,

Estoy interesado en recibir una valoración sobre una posible operación de financiación.

Detalles:
- Empresa:
- Tipo de operación:
- Importe aproximado:

Un saludo,`
      )
    }`}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-accent underline"
  >
    Abrir en Outlook 365
  </a>
</div>



            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Savia;
