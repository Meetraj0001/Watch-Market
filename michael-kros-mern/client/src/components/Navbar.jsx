import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, User, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const nav = [
  { to: "/", label: "Home", end: true },
  { to: "/collection", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/orders", label: "Orders" },
];

export default function Navbar({ onOpenCart, onSearch }) {
  const { user, logout, isAdmin } = useAuth();
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `text-xs tracking-[0.2em] uppercase transition ${
      isActive ? "text-gold" : "text-white/80 hover:text-gold"
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-20">
        <Logo />
        <nav className="hidden lg:flex items-center gap-10">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={linkClass}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Search"
            onClick={onSearch}
            className="p-2 text-white/80 hover:text-gold transition"
          >
            <Search className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2">
            {user ? (
              <>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="text-[10px] tracking-widest uppercase text-gold border border-gold/40 px-2 py-1 rounded"
                  >
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="text-[10px] tracking-widest uppercase text-white/60 hover:text-white"
                >
                  Sign out
                </button>
              </>
            ) : null}
          </div>
          <Link
            to={user ? "/orders" : "/login"}
            className="p-2 text-white/80 hover:text-gold transition"
            aria-label={user ? "Orders" : "Sign in"}
          >
            <User className="w-5 h-5" />
          </Link>
          <button
            type="button"
            onClick={onOpenCart}
            className="p-2 text-white/80 hover:text-gold transition relative"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-gold text-black text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="lg:hidden p-2 text-white/80"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <span className="text-xl">☰</span>}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-black px-4 py-4 flex flex-col gap-4">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              onClick={() => setMobileOpen(false)}
              className={linkClass}
            >
              {n.label}
            </NavLink>
          ))}
          {isAdmin && (
            <Link to="/admin" onClick={() => setMobileOpen(false)} className="text-gold text-xs tracking-widest uppercase">
              Admin Panel
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
