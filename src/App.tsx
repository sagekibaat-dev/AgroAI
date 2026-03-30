import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FarmerProvider } from "@/context/FarmerContext";
import LoginScreen from "./pages/LoginScreen";
import Dashboard from "./pages/Dashboard";
import DiseaseScreen from "./pages/DiseaseScreen";
import IrrigationScreen from "./pages/IrrigationScreen";
import WeatherScreen from "./pages/WeatherScreen";
import RecordsScreen from "./pages/RecordsScreen";
import ProfileScreen from "./pages/ProfileScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <FarmerProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginScreen />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/disease" element={<DiseaseScreen />} />
            <Route path="/irrigation" element={<IrrigationScreen />} />
            <Route path="/weather" element={<WeatherScreen />} />
            <Route path="/records" element={<RecordsScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </FarmerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
