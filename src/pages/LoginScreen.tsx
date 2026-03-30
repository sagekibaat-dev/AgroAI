import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFarmer } from "@/context/FarmerContext";
import { Leaf, Loader2 } from "lucide-react";
import farmHero from "@/assets/farm-hero.jpg";
import farmerIllustration from "@/assets/farmer-illustration.png";

const LoginScreen = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, register, loading, isLoggedIn } = useFarmer();
  const navigate = useNavigate();

  // Redirect if already logged in
  if (isLoggedIn) {
    navigate("/dashboard", { replace: true });
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let success: boolean;
    if (isSignup) {
      success = await register(name, email, password);
    } else {
      success = await login(email, password);
    }
    if (success) navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={farmHero} alt="" className="w-full h-full object-cover" width={1280} height={720} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-end px-6 pb-8 pt-16">
        <div className="text-center mb-8 animate-fade-up">
          <img src={farmerIllustration} alt="Farmer" className="w-28 h-28 mx-auto mb-4 animate-float" width={512} height={512} />
          <div className="flex items-center justify-center gap-2 mb-2">
            <Leaf className="text-primary" size={28} />
            <h1 className="text-3xl font-extrabold text-foreground">AgroAI</h1>
          </div>
          <p className="text-muted-foreground font-semibold">Your Digital Farming Assistant</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm bg-card/95 backdrop-blur-sm rounded-2xl p-6 shadow-card animate-fade-up space-y-4"
          style={{ animationDelay: "200ms" }}
        >
          <h2 className="text-xl font-bold text-center text-foreground">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h2>

          {isSignup && (
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-14 px-4 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-lg font-semibold border-2 border-transparent focus:border-primary focus:outline-none transition-colors"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full h-14 px-4 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-lg font-semibold border-2 border-transparent focus:border-primary focus:outline-none transition-colors"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full h-14 px-4 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-lg font-semibold border-2 border-transparent focus:border-primary focus:outline-none transition-colors"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:opacity-90 transition-opacity active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <><Loader2 size={20} className="animate-spin" /> Please wait...</>
            ) : (
              isSignup ? "Sign Up 🌱" : "Log In 🌾"
            )}
          </button>

          <p className="text-center text-muted-foreground">
            {isSignup ? "Already have an account?" : "New farmer?"}{" "}
            <button type="button" onClick={() => setIsSignup(!isSignup)} className="text-primary font-bold hover:underline">
              {isSignup ? "Log In" : "Sign Up"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
