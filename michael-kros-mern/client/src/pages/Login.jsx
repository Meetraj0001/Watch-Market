import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import Logo from "../components/Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const u = await login(email, password);
      if (u.role === "admin" && from === "/") navigate("/admin");
      else navigate(from);
    } catch {
      setErr("Invalid email or password.");
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <header className="border-b border-white/5 px-4 sm:px-8 py-6">
        <Logo />
      </header>
      <div className="flex-1 flex flex-col items-center px-4 py-12">
        <div className="mb-10 flex flex-col items-center">
          <div className="h-20 w-20 rounded-full border-2 border-gold flex items-center justify-center font-serif font-bold text-2xl text-gold mb-4">
            MK
          </div>
          <p className="text-gold text-[10px] tracking-[0.35em] uppercase text-center">Michael Kros — Luxury Timepieces</p>
        </div>
        <div className="w-full max-w-md bg-card border border-white/10 p-8 rounded-sm">
          <h1 className="font-serif text-3xl text-center mb-1">Welcome back</h1>
          <p className="text-center text-white/45 text-sm mb-8">Sign in to your account to continue</p>
          {err && <p className="text-red-400 text-sm text-center mb-4">{err}</p>}
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-gold/90 block mb-2">Email address</label>
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="your@email.com"
                className="w-full bg-black border border-white/15 px-3 py-2.5 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-gold/90 block mb-2">Password</label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  className="w-full bg-black border border-white/15 px-3 py-2.5 pr-10 text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-white/40 hover:text-white"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-white/60 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-white/30" />
                Remember me
              </label>
              <span className="text-gold/80 cursor-default">Forgot password?</span>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gold text-black text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2"
            >
              <ArrowRight className="w-4 h-4" />
              Sign in
            </button>
          </form>
          <p className="text-center text-sm text-white/50 mt-6">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-gold hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
