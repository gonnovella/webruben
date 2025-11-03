type Item = {
  title: string;
  company?: string;
  period: string;
  bullets?: string[];
};

const items: Item[] = [
  { title: "Consultor Área Corporativa", company: "Altria Corpo", period: "2022 – actualidad" },
  { title: "Experto en financiación empresarial", company: "IDF All Financing", period: "2022 – 2024" },
  { title: "Analista de operaciones financieras", company: "Bankia", period: "2018 – 2022" },
  { title: "Técnico en prevención de fraude", company: "Cetelem", period: "2017 – 2018" },
  { title: "Supervisor Área VIP (eventos)", company: "Real Madrid C.F. / Pastelería Mallorca", period: "2015 – 2024" },
  { title: "Superhost", company: "Airbnb", period: "2023 – actualidad" },
];

const Trayectoria = () => {
  return (
    <section className="py-12 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-poppins text-2xl md:text-3xl font-bold text-primary text-center mb-10">
          Trayectoria
        </h2>

        <ol className="relative border-s border-muted pl-6 space-y-8">
          {items.map((it, idx) => (
            <li key={idx} className="relative">
              <span className="absolute -start-2 top-1.5 h-3 w-3 rounded-full bg-primary" />
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-poppins text-base md:text-lg font-semibold">
                    {it.title}
                    {it.company ? <span className="text-muted-foreground font-normal"> · {it.company}</span> : null}
                  </h3>
                  <span className="font-inter text-xs text-muted-foreground">{it.period}</span>
                </div>
                {it.bullets && (
                  <ul className="mt-2 list-disc ml-5 text-sm text-muted-foreground space-y-1">
                    {it.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Trayectoria;
