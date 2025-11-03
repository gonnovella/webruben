import { Linkedin, Mail, Phone } from "lucide-react";
import { buildMailto, buildGmail, buildOutlookWeb, buildOutlook365 } from "@/lib/mail";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const emailTo = "r.garciadiazp@gmail.com";
  const emailSubject = "Contacto – Rubén García-Miguel";
  const emailBody = `Hola Rubén,

Quería ponerme en contacto para comentar: 

- Empresa / Proyecto:
- Motivo:
- Disponibilidad:

Un saludo,`;

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-poppins text-xl font-bold mb-3">Rubén García-Miguel Díaz-Plaza</h3>
            <p className="font-inter text-sm opacity-90">
              Consultor financiero corporativo · Gestor de inversiones inmobiliarias · Superhost de Airbnb
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins text-lg font-semibold mb-3">Contacto</h4>
            <div className="space-y-2">
              {/* Email (mailto editable) */}
              <a
               
                className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 hover:text-accent transition-all"
              >
                <Mail size={16} />
                r.garciadiazp@gmail.com
              </a>

              {/* Enlaces alternativos */}
              <div className="pl-6 -mt-1 flex flex-wrap items-center gap-3 text-[11px] opacity-80">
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
                className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 hover:text-accent transition-all"
              >
                <Phone size={16} />
                +34 666 107 511
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/ruben-garciamiguel-diazplaza-consultorareacorporativa/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 hover:text-accent transition-all"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Legal oculto (si quieres reactivarlo, descomenta) */}
          {/*
          <div>
            <h4 className="font-poppins text-lg font-semibold mb-3">Legal</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm opacity-90 hover:opacity-100 hover:text-accent transition-all">
                Aviso legal
              </a>
              <a href="#" className="block text-sm opacity-90 hover:opacity-100 hover:text-accent transition-all">
                Política de privacidad
              </a>
            </div>
          </div>
          */}
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="font-inter text-sm opacity-75">
            © {currentYear} Rubén García-Miguel Díaz-Plaza. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
