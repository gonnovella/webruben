import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import RouteLoader from "@/components/RouteLoader";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

import Finanzas from "@/pages/Finanzas";


import EventosPage from "@/pages/EventosPage";
import Inmobiliaria from "@/pages/Inmobiliaria";
import EventosFoodtruck from "@/pages/eventos/Foodtruck";
import EventosCocinaEspanola from "@/pages/eventos/CocinaEspanola";
import EventosCortadorJamon from "@/pages/eventos/CortadorJamon";
import EventosCocinaAutor from "@/pages/eventos/CocinaAutor";
const queryClient = new QueryClient();

function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <RouteLoader />
          <Routes>
            <Route path="/" element={<Index />} />
            {/* Finanzas */}
            <Route path="/finanzas" element={<Finanzas />} />
 

            {/* Otras */}
            <Route path="/eventos" element={<EventosPage />} />
  <Route path="/eventos/foodtruck" element={<EventosFoodtruck />} />
  <Route path="/eventos/cocina-espanola" element={<EventosCocinaEspanola />} />
  <Route path="/eventos/cortador-jamon" element={<EventosCortadorJamon />} />
  <Route path="/eventos/cocina-autor" element={<EventosCocinaAutor />} />
            <Route path="/inmobiliaria" element={<Inmobiliaria />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
