import { Button } from "@/components/ui/button";
import { Linkedin, Globe } from "lucide-react";
import portraitImage from "@/assets/ruben-portrait.png";

const About = () => {
  return (
    <section id="sobre-mi" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary mb-4">
              Sobre mí
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/10 rounded-2xl blur-xl" />
                <img
                  src={portraitImage}
                  alt="Rubén García-Miguel Díaz-Plaza"
                  className="relative rounded-xl shadow-xl w-full object-cover"
                />
              </div>
            </div>

            <div className="animate-fade-up space-y-6" style={{ animationDelay: "0.1s" }}>
              <p className="font-inter text-base text-foreground leading-relaxed">
                Soy <strong className="text-primary">Rubén García-Miguel Díaz-Plaza</strong>. Empecé en banca y evolucioné a la consultoría financiera para acompañar a empresas en decisiones de liquidez y crecimiento.
              </p>
              <p className="font-inter text-base text-foreground leading-relaxed">
                Aplico los mismos principios a mis proyectos inmobiliarios: claridad, rapidez y resultados medibles.
              </p>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe size={18} className="text-accent" />
                  <span className="font-inter text-sm">Español nativo · Inglés B2</span>
                </div>
              </div>

              <div className="pt-6">
<Button asChild variant="outline" size="lg">
  <a
    href="https://www.linkedin.com/in/ruben-garciamiguel-diazplaza-consultorareacorporativa/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Linkedin size={18} />
    Ver perfil en LinkedIn
  </a>
</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
