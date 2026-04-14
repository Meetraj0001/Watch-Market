import { useEffect, useState } from "react";
import { ShoppingBag, IndianRupee, Package, Clock } from "lucide-react";
import api from "../../api/client.js";
import { formatPrice } from "../../utils/formatPrice.js";

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    Promise.all([api.get("/admin/stats"), api.get("/admin/orders/recent")]).then(([s, r]) => {
      setStats(s.data);
      setRecent(r.data);
    });
  }, []);

  const cards = stats
    ? [
        {
          label: "Total orders",
          value: String(stats.totalOrders),
          sub: `${stats.pendingOrders} pending`,
          icon: ShoppingBag,
        },
        {
          label: "Total revenue",
          value: formatPrice(stats.totalRevenue),
          sub: "Lifetime sales",
          icon: IndianRupee,
        },
        {
          label: "Products listed",
          value: String(stats.productsListed),
          sub: "In inventory",
          icon: Package,
        },
        {
          label: "Pending orders",
          value: String(stats.pendingOrders),
          sub: "Awaiting processing",
          icon: Clock,
        },
      ]
    : [];

  return (
    <div>
      <h2 className="font-serif text-3xl mb-1">Dashboard overview</h2>
      <p className="text-white/45 text-sm mb-10">Real-time performance metrics and sales analytics.</p>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-14">
        {cards.map((c) => (
          <div key={c.label} className="bg-card border border-white/10 p-5 relative overflow-hidden">
            <c.icon className="absolute top-4 right-4 w-5 h-5 text-gold/40" />
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-2">{c.label}</p>
            <p className="text-2xl font-semibold text-white mb-1">{c.value}</p>
            <p className="text-xs text-white/35">{c.sub}</p>
          </div>
        ))}
      </div>
      <div>
        <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4">Recent orders</p>
        <div className="border border-white/10 rounded-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-white/40 text-[10px] tracking-widest uppercase border-b border-white/10">
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-16 text-center text-white/35">
                    No orders yet
                  </td>
                </tr>
              )}
              {recent.map((row) => (
                <tr key={row.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-mono text-xs text-white/70">{String(row.id).slice(-8)}</td>
                  <td className="px-4 py-3">{row.customer}</td>
                  <td className="px-4 py-3 text-white/50 text-xs">{new Date(row.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-gold">{formatPrice(row.amount)}</td>
                  <td className="px-4 py-3 text-xs uppercase text-white/50">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
