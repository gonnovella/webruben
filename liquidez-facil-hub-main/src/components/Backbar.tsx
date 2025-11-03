import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const BackBar = ({ fallback = "/eventos" }: { fallback?: string }) => {
  const navigate = useNavigate();
  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate(fallback);
  };
  return (
    <div className="container mx-auto px-4">
      <div className="py-4">
        <button
          onClick={goBack}
          className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-accent/10"
        >
          <ArrowLeft size={16} />
          Volver
        </button>
      </div>
    </div>
  );
};

export default BackBar;
