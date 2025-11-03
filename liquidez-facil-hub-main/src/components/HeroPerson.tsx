import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Linkedin } from "lucide-react";

const HeroPerson = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-indigo-50" />
      <div className="container mx-auto px-4">
        <div className="py-14 md:py-20 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          {/* Texto */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
Rubén García-Miguel Díaz-Plaza            </span>

            <h1 className="mt-4 font-poppins text-3xl md:text-5xl font-bold text-primary leading-tight">
              Liquidez, estrategia e <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">impacto real</span>.
            </h1>

            <p className="font-inter text-muted-foreground mt-4 max-w-xl">
              Consultor financiero corporativo, gestor de inversiones inmobiliarias y productor de eventos gastronómicos. 
              Mismo enfoque en todo: claridad, velocidad y buen trato. Primer diagnóstico sin coste (15’).
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
  <Button
    onClick={() => {
      const contacto = document.getElementById("contacto");
      if (contacto) contacto.scrollIntoView({ behavior: "smooth" });
    }}
    className="font-medium"
  >
    Hablemos
  </Button>

  <Button asChild variant="outline" className="font-medium">
    <a
      href="https://www.linkedin.com/in/ruben-garciamiguel-diazplaza-consultorareacorporativa/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
    </a>
  </Button>
</div>


                      <div className="mt-6 grid grid-cols-3 max-w-md rounded-2xl border border-border bg-white/70 backdrop-blur shadow-sm">
              {[
                ["+12M €", "financiados"],
                ["+500", "empresas asesoradas"],
                ["Madrid", "España"],
              ].map(([k, v]) => (
                <div key={k} className="px-4 py-3 text-center">
                  <div className="font-poppins font-semibold">{k}</div>
                  <div className="text-xs text-muted-foreground">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Foto */}
          <div className="relative">
            <div className="relative max-w-sm mx-auto">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-indigo-200 to-blue-100 blur-lg" />
              <div className="relative rounded-3xl overflow-hidden border border-border bg-white shadow-lg">
                <img
                  src="/ruben.jpg"
                  alt="Rubén García-Miguel"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroPerson;
