import { Leaf, Droplets, CloudSun, BookOpen } from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";
import FeatureCard from "@/components/FeatureCard";
import BottomNav from "@/components/BottomNav";

const Dashboard = () => {
  const { name } = useFarmer();

  const features = [
    {
      icon: <Leaf size={28} />,
      title: "Disease Detection",
      description: "Scan your crops for diseases",
      to: "/disease",
    },
    {
      icon: <Droplets size={28} />,
      title: "Irrigation Advice",
      description: "Get smart watering tips",
      to: "/irrigation",
    },
    {
      icon: <CloudSun size={28} />,
      title: "Weather Alerts",
      description: "Check today's weather",
      to: "/weather",
    },
    {
      icon: <BookOpen size={28} />,
      title: "Farm Records",
      description: "Track your farming activity",
      to: "/records",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-10 rounded-b-3xl">
        <p className="text-primary-foreground/80 font-semibold">Good day!</p>
        <h1 className="text-2xl font-extrabold text-primary-foreground mt-1">
          Hello, {name} 👋
        </h1>
        <p className="text-primary-foreground/70 text-sm mt-2 font-semibold">
          What would you like to do today?
        </p>
      </div>

      {/* Feature Cards */}
      <div className="px-5 -mt-5 space-y-4">
        {features.map((feature, index) => (
          <FeatureCard key={feature.to} {...feature} delay={index * 100} />
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
