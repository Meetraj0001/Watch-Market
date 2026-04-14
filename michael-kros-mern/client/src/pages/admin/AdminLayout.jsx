import { NavLink, Outlet, Link } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingBag, Database, Shield, ArrowLeft } from "lucide-react";

const tabs = [
  { to: "/admin/overview", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/inventory", label: "Inventory", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/database", label: "Database", icon: Database },
  { to: "/admin/security", label: "Security", icon: Shield },
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-6 py-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full border-2 border-gold flex items-center justify-center font-serif text-gold font-bold">
              MK
            </div>
            <div>
              <h1 className="font-serif text-2xl">Admin Panel</h1>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/50">Michael Kros · Internal management</p>
            </div>
          </div>
          <Link to="/" className="flex items-center gap-2 text-sm text-white/70 hover:text-gold transition">
            <ArrowLeft className="w-4 h-4" />
            Back to Store
          </Link>
        </div>
        <nav className="max-w-6xl mx-auto mt-6 flex flex-wrap gap-6 border-t border-white/5 pt-4">
          {tabs.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 text-xs tracking-[0.15em] uppercase pb-2 border-b-2 transition ${
                  isActive ? "text-gold border-gold" : "text-white/60 border-transparent hover:text-white"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Outlet />
      </div>
    </div>
  );
}
