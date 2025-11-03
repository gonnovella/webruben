import { useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight, Building2, Receipt, UtensilsCrossed, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroHome = () => {
  const navigate = useNavigate();

  const pills = ["Diagnóstico en 15’", "Proceso 100% digital", "Acompañamiento hasta cierre"];

  const blocks = [
    {
      id: "finanzas",
      title: "Finanzas",
      desc: "Liquidez, hipotecas, planificación e inversión.",
      icon: <Receipt className="w-5 h-5" />,
      to: "/finanzas",
    },
    {
      id: "eventos",
      title: "Eventos",
      desc: "FoodTruck, cocina española, cortador, autor.",
      icon: <UtensilsCrossed className="w-5 h-5" />,
      to: "/eventos",
    },
    {
      id: "inmo",
      title: "Inmobiliaria",
      desc: "Gestión de alojamientos (Airbnb) y reformas con ROI.",
      icon: <Home className="w-5 h-5" />,
      to: "/inmobiliaria",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* fondo sutil con degradado y geometría */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-indigo-50" />
      <div className="container mx-auto px-4">
        <div className="py-14 md:py-20 grid lg:grid-cols-2 gap-10 items-center">
          {/* copy principal */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
              <Building2 className="w-4 h-4" /> Rubén García-Miguel Díaz-Plaza
            </div>

            <h1 className="mt-4 font-poppins text-3xl md:text-5xl font-bold text-primary leading-tight">
              Liquidez, crecimiento y experiencias —{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">
                todo en un mismo sitio.
              </span>
            </h1>

            <p className="font-inter text-muted-foreground mt-4 max-w-xl">
              Consultoría financiera y alternativa para empresas y particulares, producción de
              eventos gastronómicos y gestión inmobiliaria con foco en resultados.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {pills.map((p) => (
                <span key={p} className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs">
                  <CheckCircle className="w-3.5 h-3.5 text-accent" /> {p}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <Button onClick={() => navigate("/finanzas")} className="font-medium">
                Empezar por Finanzas <ArrowRight className="ml-1.5 w-4 h-4" />
              </Button>
              <Button variant="outline" onClick={() => navigate("/eventos")} className="font-medium">
                Ver Eventos
              </Button>
            </div>
          </div>

          {/* accesos a verticales */}
          <div className="grid sm:grid-cols-2 gap-4">
            {blocks.map((b) => (
              <button
                key={b.id}
                onClick={() => navigate(b.to)}
                className="group rounded-2xl border border-border bg-card p-5 text-left shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-lg bg-primary/10 text-primary p-2">{b.icon}</div>
                  <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="font-poppins text-lg font-semibold mt-3">{b.title}</h3>
                <p className="font-inter text-sm text-muted-foreground mt-1">{b.desc}</p>
              </button>
            ))}

            {/* tarjeta métrica */}
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:col-span-2">
              <div className="grid grid-cols-3 divide-x text-center">
                <div className="px-3">
                  <div className="font-poppins text-xl font-bold">+12M €</div>
                  <div className="text-xs text-muted-foreground">financiados</div>
                </div>
                <div className="px-3">
                  <div className="font-poppins text-xl font-bold">+500</div>
                  <div className="text-xs text-muted-foreground">empresas asesoradas</div>
                </div>
                <div className="px-3">
                  <div className="font-poppins text-xl font-bold">Madrid</div>
                  <div className="text-xs text-muted-foreground">España</div>
                </div>
              </div>
              <p className="font-inter text-xs text-muted-foreground mt-3">
                *Primer diagnóstico sin coste (15’). Documentación justa; cierre acompañado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroHome;
