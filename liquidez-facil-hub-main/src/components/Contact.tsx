import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { buildMailto, buildGmail, buildOutlookWeb, buildOutlook365 } from "@/lib/mail";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const emailTo = "r.garciadiazp@gmail.com";
  const emailSubject = "Contacto – Rubén García-Miguel Díaz-Plaza";
  const emailBody = `Hola Rubén,

Quería ponerme en contacto para comentar: 

- Empresa / Proyecto:
- Motivo:
- Disponibilidad:

Un saludo,`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensaje enviado",
      description: "Gracias por tu interés. Te responderé en breve.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contacto" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary mb-4">
              Contacto
            </h2>
            <p className="font-inter text-lg text-muted-foreground">
              Cuéntame tu caso y preparo un primer análisis sin coste.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            {/* <div className="animate-fade-up">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="font-inter">
                    Nombre y empresa
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="Juan Pérez - Empresa S.L."
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="font-inter">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="email@ejemplo.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="font-inter">
                    Teléfono
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="+34 600 000 000"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="font-inter">
                    Mensaje
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-2 min-h-[120px]"
                    placeholder="Cuéntame tu caso..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" variant="hero" className="flex-1">
                    Enviar
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    asChild
                  >
                    <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                      <Calendar size={18} />
                      Agendar 15'
                    </a>
                  </Button>
                </div>

                <p className="font-inter text-xs text-muted-foreground">
                  Al enviar este formulario, aceptas el tratamiento de tus datos con fines de
                  contacto profesional.
                </p>
              </form>
            </div> */}
<div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                <h4 className="font-poppins text-lg font-semibold text-primary mb-3">
                  Disponibilidad
                </h4>
                <p className="font-inter text-sm text-muted-foreground">
                  Respondo en <strong className="text-foreground">menos de 24h</strong> para
                  valoraciones iniciales y diagnósticos rápidos.
                </p>
              </div>
            {/* Contact Info */}
            <div className="animate-fade-up space-y-8" style={{ animationDelay: "0.1s" }}>
              <div className="bg-card rounded-xl p-8 shadow-md border border-border">
                <h3 className="font-poppins text-xl font-semibold text-primary mb-6">
                  Datos directos
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-inter text-sm font-medium text-foreground">Madrid</p>
                      <p className="font-inter text-xs text-muted-foreground">España</p>
                    </div>
                  </div>

                  {/* Email principal (mailto editable) */}
                  <a
                    className="flex items-center gap-3 hover:text-accent transition-colors group"
                  >
                    <Mail className="w-5 h-5 text-accent" />
                    <span className="font-inter text-sm text-foreground group-hover:text-accent">
                      {emailTo}
                    </span>
                  </a>

                  {/* Alternativas web por si no hay cliente configurado */}
                  <div className="pl-8 -mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <a
                      href={buildGmail(emailTo, emailSubject, emailBody)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-accent"
                    >
                      Abrir en Gmail
                    </a>
                    <span>·</span>
                    <a
                      href={buildOutlookWeb(emailTo, emailSubject, emailBody)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-accent"
                    >
                      Outlook Web
                    </a>
                    <span>·</span>
                    <a
                      href={buildOutlook365(emailTo, emailSubject, emailBody)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-accent"
                    >
                      Outlook 365
                    </a>
                  </div>

                  {/* Teléfono */}
                  <a
                    href="tel:+34666107511"
                    className="flex items-center gap-3 hover:text-accent transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-accent" />
                    <span className="font-inter text-sm text-foreground group-hover:text-accent">
                      +34 666 107 511
                    </span>
                  </a>
                </div>
              </div>

              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
