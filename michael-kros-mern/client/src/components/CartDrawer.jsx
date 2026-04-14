import { useState } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/client.js";
import SafeImage from "./SafeImage.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/formatPrice.js";

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, setQuantity, total, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  async function checkout() {
    setErr("");
    if (!user) {
      navigate("/login");
      onClose();
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/orders", {
        items: items.map((i) => ({
          productId: i.product._id,
          quantity: i.quantity,
        })),
      });
      clear();
      onClose();
      navigate("/orders");
    } catch (e) {
      setErr(e.response?.data?.message || "Checkout failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[55] flex justify-end">
      <button type="button" className="flex-1 bg-black/60" aria-label="Close cart overlay" onClick={onClose} />
      <aside className="w-full max-w-md bg-[#0f0f0f] border-l border-white/10 flex flex-col h-full shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="font-serif text-xl">Your bag</h2>
          <button type="button" onClick={onClose} className="p-2 text-white/50 hover:text-white" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 && <p className="text-white/40 text-sm">Your cart is empty.</p>}
          {items.map((line) => (
            <div key={line.product._id} className="flex gap-3 border-b border-white/5 pb-4">
              <SafeImage src={line.product.imageUrl} alt="" className="w-20 h-24 object-cover rounded-sm" />
              <div className="flex-1 min-w-0">
                <p className="font-serif text-sm truncate">{line.product.name}</p>
                <p className="text-xs text-white/40">{line.product.brand}</p>
                <p className="text-gold text-sm mt-1">{formatPrice(line.product.price)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    type="button"
                    className="w-7 h-7 border border-white/20 text-sm"
                    onClick={() => setQuantity(line.product._id, line.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="text-sm w-6 text-center">{line.quantity}</span>
                  <button
                    type="button"
                    className="w-7 h-7 border border-white/20 text-sm"
                    onClick={() => setQuantity(line.product._id, line.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="ml-auto text-xs text-white/40 hover:text-red-400 uppercase tracking-wider"
                    onClick={() => removeItem(line.product._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {err && <p className="px-5 text-sm text-red-400">{err}</p>}
        <div className="p-5 border-t border-white/10 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Subtotal</span>
            <span className="text-gold font-semibold">{formatPrice(total)}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0 || submitting}
            onClick={checkout}
            className="w-full py-3 bg-gold text-black text-xs font-bold tracking-[0.2em] uppercase disabled:opacity-40"
          >
            {user ? (submitting ? "Processing…" : "Checkout") : "Sign in to checkout"}
          </button>
        </div>
      </aside>
    </div>
  );
}
