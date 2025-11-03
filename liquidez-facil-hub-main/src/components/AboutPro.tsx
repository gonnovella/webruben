const AboutPro = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-primary">Sobre mí</h2>
          <p className="font-inter text-muted-foreground mt-3">
            Consultor financiero corporativo, gestor de inversiones inmobiliarias y productor de
            eventos gastronómicos. Mismo enfoque en todo: claridad, velocidad y buen trato.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card title="De la banca a la consultoría">
            Arranqué en banca y análisis de operaciones. Hoy acompaño a empresas y patrimonios
            en decisiones financieras con impacto real y tiempos cortos.
          </Card>

          <Card title="De los números a las relaciones">
            Creo en procesos simples, feedback constante y documentación justa. El objetivo es que
            todo fluya sin fricciones.
          </Card>

          <Card title="Del corporate al ladrillo (y a la mesa)">
            Aplico los mismos criterios en mis proyectos personales: inversión inmobiliaria
            (gestión, reformas con ROI) y experiencias gastronómicas.
          </Card>
        </div>
      </div>
    </section>
  );
};

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
    <h3 className="font-poppins text-xl font-semibold">{title}</h3>
    <p className="font-inter text-sm text-muted-foreground mt-2">{children}</p>
  </div>
);

export default AboutPro;
