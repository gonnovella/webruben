import { Link } from "react-router-dom";

type Props = {
  to: string;
  title: string;
  subtitle?: string;
  image: string; // /images/eventos/xxx.jpg
};

const EventCard = ({ to, title, subtitle, image }: Props) => {
  return (
    <Link
      to={to}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      {/* Altura consistente con aspect ratio agradable */}
      <div className="relative aspect-[16/10] md:aspect-[5/3]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <h3 className="font-poppins text-lg md:text-xl font-semibold">{title}</h3>
          {subtitle && <p className="font-inter text-sm opacity-90">{subtitle}</p>}
          <span className="mt-3 inline-flex items-center text-xs md:text-sm rounded-lg bg-white/15 px-3 py-1 backdrop-blur-sm group-hover:bg-white/25 transition-colors">
            Ver detalle →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
