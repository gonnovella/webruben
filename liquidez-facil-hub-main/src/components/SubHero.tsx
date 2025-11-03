type Props = {
  image: string;
  alt: string;
  height?: string; // tailwind class, default h-[42vh]
};

const SubHero = ({ image, alt, height = "h-[42vh] md:h-[48vh]" }: Props) => {
  return (
    <section className="pt-2">
      <div className="container mx-auto px-4">
        <div className={`relative ${height} max-w-6xl mx-auto overflow-hidden rounded-2xl border border-border`}>
          <img src={image} alt={alt} className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default SubHero;
