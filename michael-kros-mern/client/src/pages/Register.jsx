import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Plus } from "lucide-react";
import Logo from "../components/Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [show, setShow] = useState(false);
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    if (form.password !== form.confirm) {
      setErr("Passwords do not match.");
      return;
    }
    if (!agree) {
      setErr("Please accept the terms.");
      return;
    }
    try {
      await register({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      });
      navigate("/");
    } catch (ex) {
      setErr(ex.response?.data?.message || "Registration failed.");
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
          <p className="text-gold text-[10px] tracking-[0.3em] uppercase text-center">Michael Kros — Luxury Timepieces</p>
        </div>
        <div className="w-full max-w-md bg-card border border-white/10 p-8 rounded-sm">
          <h1 className="font-serif text-3xl text-center mb-1">Create account</h1>
          <p className="text-center text-white/45 text-sm mb-8">Join the Michael Kros community</p>
          {err && <p className="text-red-400 text-sm text-center mb-4">{err}</p>}
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-1.5">First name</label>
                <input
                  required
                  className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                  placeholder="John"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-1.5">Last name</label>
                <input
                  required
                  className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                  placeholder="Doe"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-1.5">Email address</label>
              <input
                required
                type="email"
                className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-1.5">Password</label>
              <div className="relative">
                <input
                  required
                  minLength={8}
                  type={show ? "text" : "password"}
                  className="w-full bg-black border border-white/15 px-3 py-2 pr-10 text-sm"
                  placeholder="Min 8 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-white/40"
                  onClick={() => setShow((s) => !s)}
                >
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-white/40 block mb-1.5">Confirm password</label>
              <input
                required
                type="password"
                className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              />
            </div>
            <label className="flex items-start gap-2 text-xs text-white/55 cursor-pointer">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5" />
              <span>
                I agree to the <span className="text-gold">Terms of Service</span> and{" "}
                <span className="text-gold">Privacy Policy</span>
              </span>
            </label>
            <button
              type="submit"
              className="w-full py-3 bg-gold text-black text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create account
            </button>
          </form>
          <p className="text-center text-sm text-white/50 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-gold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
