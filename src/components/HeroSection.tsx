import { useState } from "react";
import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const HeroSection = () => {
  const { isAuthenticated, login, loginAsGuest } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "username" && password === "123456") {
      login();
      toast.success("Welcome back!");
    } else {
      toast.error("Invalid credentials");
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    toast.success("Welcome, Guest!");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Luxury jewelry collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Side: Branding (Always Visible) */}
        <div className="max-w-2xl">
          {/* Decorative line */}
          <div className="w-16 h-px bg-primary mb-8 animate-fade-up" />

          {/* Brand Name */}
          <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-[0.05em] text-foreground mb-4 animate-fade-up animation-delay-200">
            PIXRITY
          </h1>

          <p className="font-elegant font-extrabold text-2xl md:text-3xl tracking-[0.3em] text-primary mb-8 animate-fade-up animation-delay-200">
            JEWELLERS
          </p>

          {/* Tagline */}
          <p className="font-elegant text-xl md:text-2xl text-foreground/80 italic leading-relaxed mb-12 animate-fade-up animation-delay-400">
            "Transforming experiences"
          </p>

          {/* CTA Button (Only show if logged in, or maybe always? keeping hidden if not logged in to focus on login) */}
          {isAuthenticated && (
            <div className="animate-fade-up animation-delay-600">
              <Link to="/collections" className="btn-hero inline-block">
                Start exploring our collections
              </Link>
            </div>
          )}
        </div>

        {/* Right Side: Login Form (Only if NOT authenticated) */}
        {!isAuthenticated && (
          <div className="flex justify-end w-full">
            <div className="w-full max-w-sm bg-white/80 backdrop-blur-md p-6 rounded-lg shadow-2xl border border-white/40 animate-fade-up">
              <div className="text-center mb-6">
                <h1 className="font-display text-3xl text-foreground mb-1 tracking-widest">PIXRITY</h1>
                <p className="text-primary font-elegant tracking-[0.2em] text-xs">JEWELLERS</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">Username</label>
                  <Input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="bg-white/50 border-input text-foreground h-9 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">Password</label>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/50 border-input text-foreground h-9 text-sm"
                  />
                </div>

                <Button type="submit" className="w-full h-9 bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
                  Login
                </Button>

                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border/50" />
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase">
                    <span className="bg-transparent px-2 text-muted-foreground">Or</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-9 border-primary text-primary hover:bg-primary/10 text-sm"
                  onClick={handleGuestLogin}
                >
                  Guest User
                </Button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Scroll indicator - Only show if authenticated */}
      {isAuthenticated && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent" />
        </div>
      )}
    </section>
  );
};

export default HeroSection;
