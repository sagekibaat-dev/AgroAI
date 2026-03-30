import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Droplets, Sprout, Loader2 } from "lucide-react";
import { irrigationService } from "@/services/irrigationService";

const getFallbackAdvice = (moisture: number) => {
  if (moisture < 30) return { level: "low" as const, recommendation: "Water required! Your soil is very dry." };
  if (moisture < 60) return { level: "moderate" as const, recommendation: "Moderate irrigation recommended." };
  return { level: "good" as const, recommendation: "No watering required. Soil is well hydrated!" };
};

const IrrigationScreen = () => {
  const navigate = useNavigate();
  const [moisture, setMoisture] = useState(50);
  const [advice, setAdvice] = useState<{ level: string; recommendation: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    try {
      const data = await irrigationService.getAdvice(moisture);
      const level = data.recommendation.toLowerCase().includes("no") ? "good" : data.recommendation.toLowerCase().includes("moderate") ? "moderate" : "low";
      setAdvice({ level, recommendation: data.recommendation });
    } catch {
      const fallback = getFallbackAdvice(moisture);
      setAdvice(fallback);
    } finally {
      setLoading(false);
    }
  };

  const getDisplay = () => {
    if (!advice) return null;
    if (advice.level === "low") return { icon: "💧", color: "text-destructive", bg: "bg-destructive/10", title: "Dry Soil!" };
    if (advice.level === "moderate") return { icon: "🌱", color: "text-warning", bg: "bg-warning/10", title: "Moderate" };
    return { icon: "✅", color: "text-success", bg: "bg-success/10", title: "Well Hydrated" };
  };

  const display = getDisplay();

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="bg-primary px-5 pt-12 pb-6 flex items-center gap-3 rounded-b-3xl">
        <button onClick={() => navigate(-1)} className="text-primary-foreground p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-extrabold text-primary-foreground">💧 Irrigation Advice</h1>
      </div>

      <div className="px-5 mt-6 space-y-6">
        <div className="bg-card rounded-2xl p-6 shadow-card">
          <label className="block mb-4">
            <span className="text-foreground font-bold text-lg flex items-center gap-2">
              <Droplets size={20} className="text-info" /> Soil Moisture Level
            </span>
            <span className="text-muted-foreground text-sm mt-1 block">Drag the slider to set moisture %</span>
          </label>
          <div className="relative mt-4">
            <input
              type="range" min={0} max={100} value={moisture}
              onChange={(e) => setMoisture(Number(e.target.value))}
              className="w-full h-3 rounded-full appearance-none cursor-pointer bg-muted accent-primary"
            />
            <div className="flex justify-between mt-2 text-sm text-muted-foreground font-semibold">
              <span>0%</span>
              <span className="text-foreground text-2xl font-extrabold">{moisture}%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleGetAdvice}
          disabled={loading}
          className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-bold text-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-transform disabled:opacity-60"
        >
          {loading ? <><Loader2 size={20} className="animate-spin" /> Getting advice...</> : <><Sprout size={20} /> Get Advice</>}
        </button>

        {advice && display && (
          <div className={`rounded-2xl p-6 ${display.bg} border-2 border-current/10 animate-scale-in`}>
            <p className="text-4xl mb-3">{display.icon}</p>
            <h3 className={`font-bold text-xl ${display.color}`}>{display.title}</h3>
            <p className="text-foreground font-semibold mt-2">{advice.recommendation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default IrrigationScreen;
