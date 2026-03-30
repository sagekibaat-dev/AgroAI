import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Thermometer, Droplets, CloudRain, CloudSun, Loader2, RefreshCw } from "lucide-react";
import { weatherService, WeatherData } from "@/services/weatherService";

const mockWeather: WeatherData = {
  temperature: 32,
  humidity: 65,
  condition: "Partly Cloudy",
  alert: "Rain expected tomorrow — avoid irrigation today",
};

const WeatherScreen = () => {
  const navigate = useNavigate();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("Sangli");

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const data = await weatherService.getCurrent(city);
      setWeather(data);
    } catch {
      setWeather(mockWeather);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWeather(); }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 size={40} className="text-primary animate-spin" />
      </div>
    );
  }

  const w = weather || mockWeather;

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="bg-primary px-5 pt-12 pb-6 flex items-center gap-3 rounded-b-3xl">
        <button onClick={() => navigate(-1)} className="text-primary-foreground p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-extrabold text-primary-foreground flex-1">🌦️ Weather Alerts</h1>
        <button onClick={fetchWeather} className="text-primary-foreground p-2">
          <RefreshCw size={20} />
        </button>
      </div>

      <div className="px-5 mt-6 space-y-5">
        {/* City selector */}
        <div className="flex gap-2">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className="flex-1 h-12 px-4 rounded-xl bg-card text-foreground placeholder:text-muted-foreground font-semibold border-2 border-transparent focus:border-primary focus:outline-none shadow-card"
          />
          <button onClick={fetchWeather} className="h-12 px-5 rounded-xl bg-primary text-primary-foreground font-bold">Go</button>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-card text-center animate-fade-up">
          <CloudSun size={56} className="text-warning mx-auto mb-3" />
          <h2 className="text-4xl font-extrabold text-foreground">{w.temperature}°C</h2>
          <p className="text-muted-foreground font-semibold mt-1">{w.condition}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 animate-fade-up" style={{ animationDelay: "100ms" }}>
          <div className="bg-card rounded-xl p-4 text-center shadow-card">
            <Thermometer size={24} className="text-destructive mx-auto mb-2" />
            <p className="text-xl font-extrabold text-foreground">{w.temperature}°</p>
            <p className="text-xs text-muted-foreground font-semibold">Temperature</p>
          </div>
          <div className="bg-card rounded-xl p-4 text-center shadow-card">
            <Droplets size={24} className="text-info mx-auto mb-2" />
            <p className="text-xl font-extrabold text-foreground">{w.humidity}%</p>
            <p className="text-xs text-muted-foreground font-semibold">Humidity</p>
          </div>
        </div>

        {w.alert && (
          <div className="rounded-xl p-4 bg-warning/10 border border-warning/20 animate-fade-up" style={{ animationDelay: "200ms" }}>
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <p className="text-foreground font-semibold">{w.alert}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherScreen;
