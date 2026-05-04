import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Mail, Lock, ArrowRight } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-sidebar text-sidebar-foreground relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-xl">IPMS</div>
            <div className="text-xs text-sidebar-muted">Intellectual Property Management</div>
          </div>
        </div>
        <div className="relative space-y-6">
          <h1 className="text-5xl font-bold leading-tight">
            Protect what's <span className="bg-gradient-primary bg-clip-text text-transparent">yours.</span>
          </h1>
          <p className="text-sidebar-muted text-lg max-w-md">
            Detect, track, and secure intellectual property across the digital landscape with AI-powered similarity scanning.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-8">
            {[["12K+", "IPs Tracked"], ["98%", "Accuracy"], ["24/7", "Monitoring"]].map(([v, l]) => (
              <div key={l}>
                <div className="text-2xl font-bold text-sidebar-active">{v}</div>
                <div className="text-xs text-sidebar-muted mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative text-xs text-sidebar-muted">© 2026 IPMS. All rights reserved.</div>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md animate-fade-in">
          <div className="md:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary grid place-items-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="font-bold text-lg">IPMS</div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">{mode === "login" ? "Welcome back" : "Create account"}</h2>
          <p className="text-muted-foreground mt-2">
            {mode === "login" ? "Sign in to access your dashboard" : "Start protecting your IP today"}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {mode === "signup" && (
              <div>
                <label className="text-sm font-medium">Full name</label>
                <input required defaultValue="Alex Kumar" className="mt-1.5 w-full px-4 py-3 rounded-lg border border-border bg-card focus:border-primary focus:outline-none transition-smooth" />
              </div>
            )}
            <div>
              <label className="text-sm font-medium">Email</label>
              <div className="relative mt-1.5">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input required type="email" defaultValue="alex@ipms.io" className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-card focus:border-primary focus:outline-none transition-smooth" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <div className="relative mt-1.5">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input required type="password" defaultValue="password" className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-card focus:border-primary focus:outline-none transition-smooth" />
              </div>
            </div>

            <button type="submit" className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 rounded-lg shadow-elegant hover:shadow-glow transition-smooth flex items-center justify-center gap-2 group">
              {mode === "login" ? "Sign in" : "Create account"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {mode === "login" ? "New to IPMS? " : "Already have an account? "}
            <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="text-primary font-semibold hover:underline">
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
