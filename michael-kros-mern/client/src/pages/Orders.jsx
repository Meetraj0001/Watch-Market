import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import api from "../api/client.js";
import { formatPrice } from "../utils/formatPrice.js";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/orders/my")
      .then((res) => setOrders(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-white/40 text-sm">Loading your orders…</div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <h1 className="font-serif text-3xl mb-10">Your orders</h1>
        <div className="bg-card border border-white/10 rounded-sm py-24 flex flex-col items-center text-center">
          <Package className="w-14 h-14 text-white/20 mb-4" strokeWidth={1} />
          <p className="font-semibold text-lg">No orders found</p>
          <p className="text-white/40 text-sm mt-2">You haven&apos;t placed any orders yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl mb-10">Your orders</h1>
      <ul className="space-y-6">
        {orders.map((o) => (
          <li key={o._id} className="bg-card border border-white/10 p-6 rounded-sm">
            <div className="flex flex-wrap justify-between gap-2 text-sm mb-4">
              <span className="text-white/50">
                Order <span className="text-white font-mono text-xs">{o._id.slice(-8)}</span>
              </span>
              <span className="text-gold font-semibold">{formatPrice(o.totalAmount)}</span>
              <span className="w-full sm:w-auto text-xs uppercase tracking-wider text-white/40">{o.status}</span>
              <span className="text-xs text-white/40">{new Date(o.createdAt).toLocaleString()}</span>
            </div>
            <ul className="border-t border-white/5 pt-4 space-y-2 text-sm text-white/70">
              {o.items.map((line, i) => (
                <li key={i} className="flex justify-between">
                  <span>
                    {line.brand} — {line.name} × {line.quantity}
                  </span>
                  <span>{formatPrice(line.unitPrice * line.quantity)}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
