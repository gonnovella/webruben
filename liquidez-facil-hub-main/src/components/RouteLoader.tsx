import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Loader from "@/components/Loader";

const RouteLoader = ({ duration = 600 }: { duration?: number }) => {
  const location = useLocation();
  const [show, setShow] = useState(false);

  // rutas donde NO usar el loader genérico
  const skipPrefixes = ["/eventos/"]; // subpáginas de eventos

  useEffect(() => {
    const path = location.pathname || "/";
    const skip = skipPrefixes.some((p) => path.startsWith(p));
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (skip) {
      setShow(false);
      return;
    }
    setShow(true);
    const t = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(t);
  }, [location.pathname, duration]);

  return <Loader show={show} />;
};

export default RouteLoader;
