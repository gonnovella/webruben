import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goHomeAnd = (cb?: () => void) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => cb && cb(), 150);
    } else {
      cb && cb();
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => navigate(0), 200);
    } else {
      navigate("/");
      setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 150);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 bg-transparent border-none outline-none cursor-pointer group"
            aria-label="Ir al inicio"
          >
            <img src="/logo.png" alt="Logo" className="h-8 w-auto transition-transform group-hover:scale-105" />
            <span className="font-poppins font-bold text-xl text-primary group-hover:text-accent transition-colors">
              Rubén García-Miguel
            </span>
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => navigate("/finanzas")} className="font-inter text-sm hover:text-accent transition-colors font-medium">Finanzas</button>
            <button onClick={() => navigate("/eventos")} className="font-inter text-sm hover:text-accent transition-colors font-medium">Eventos</button>
            <button onClick={() => navigate("/inmobiliaria")} className="font-inter text-sm hover:text-accent transition-colors font-medium">Inmobiliaria</button>
            <Button variant="hero" size="sm" onClick={() => goHomeAnd(() => scrollToSection("contacto"))}>
              Hablemos
            </Button>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <button onClick={() => { setIsMobileMenuOpen(false); navigate("/finanzas"); }} className="text-left font-inter text-sm hover:text-accent transition-colors font-medium">Finanzas</button>
              <button onClick={() => { setIsMobileMenuOpen(false); navigate("/eventos"); }} className="text-left font-inter text-sm hover:text-accent transition-colors font-medium">Eventos</button>
              <button onClick={() => { setIsMobileMenuOpen(false); navigate("/inmobiliaria"); }} className="text-left font-inter text-sm hover:text-accent transition-colors font-medium">Inmobiliaria</button>
              <Button variant="hero" size="sm" onClick={() => goHomeAnd(() => scrollToSection("contacto"))}>
                Hablemos
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
