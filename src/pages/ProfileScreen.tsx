import { useFarmer } from "@/context/FarmerContext";
import { useNavigate } from "react-router-dom";
import { LogOut, User, Mail, Leaf } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const ProfileScreen = () => {
  const { name, email, logout, records } = useFarmer();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-primary px-5 pt-12 pb-10 rounded-b-3xl text-center">
        <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-3">
          <User size={40} className="text-primary-foreground" />
        </div>
        <h1 className="text-xl font-extrabold text-primary-foreground">{name}</h1>
        <p className="text-primary-foreground/70 font-semibold">{email}</p>
      </div>

      <div className="px-5 mt-6 space-y-4">
        <div className="bg-card rounded-2xl p-5 shadow-card">
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <Leaf size={18} className="text-primary" /> Farm Summary
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted rounded-xl p-4 text-center">
              <p className="text-2xl font-extrabold text-primary">{records.length}</p>
              <p className="text-sm text-muted-foreground font-semibold">Records</p>
            </div>
            <div className="bg-muted rounded-xl p-4 text-center">
              <p className="text-2xl font-extrabold text-primary">
                {new Set(records.map((r) => r.crop)).size}
              </p>
              <p className="text-sm text-muted-foreground font-semibold">Crops</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          <div className="p-5 flex items-center gap-3 border-b border-border">
            <Mail size={20} className="text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground font-semibold">Email</p>
              <p className="text-foreground font-bold">{email}</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full h-14 rounded-xl bg-destructive/10 text-destructive font-bold text-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <LogOut size={20} />
          Log Out
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default ProfileScreen;
