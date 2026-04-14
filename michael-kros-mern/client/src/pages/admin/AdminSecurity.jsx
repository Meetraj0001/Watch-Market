import { Check, Lock, Shield } from "lucide-react";

export default function AdminSecurity() {
  return (
    <div>
      <h2 className="font-serif text-3xl mb-1">Authentication &amp; security</h2>
      <p className="text-white/45 text-sm mb-10">Manage admin access, JWT authentication, and security settings.</p>
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
        <div className="bg-card border border-white/10 p-6 flex gap-4">
          <Shield className="w-8 h-8 text-emerald-400 shrink-0" />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] tracking-widest uppercase text-white/50">Auth system</span>
            </div>
            <p className="text-emerald-400 font-medium flex items-center gap-1 mb-2">
              <Check className="w-4 h-4" /> JWT active
            </p>
            <p className="text-xs text-white/40">7-day token expiry · HS256</p>
          </div>
        </div>
        <div className="bg-card border border-white/10 p-6 flex gap-4">
          <Lock className="w-8 h-8 text-emerald-400 shrink-0" />
          <div>
            <span className="text-[10px] tracking-widest uppercase text-white/50">Passwords</span>
            <p className="text-emerald-400 font-medium flex items-center gap-1 mt-1 mb-2">
              <Check className="w-4 h-4" /> bcrypt hashed
            </p>
            <p className="text-xs text-white/40">12 salt rounds · bcryptjs</p>
          </div>
        </div>
      </div>
    </div>
  );
}
