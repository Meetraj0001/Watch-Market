import { useEffect, useState } from "react";
import api from "../../api/client.js";
import { formatPrice } from "../../utils/formatPrice.js";

const STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  async function load() {
    const { data } = await api.get("/admin/orders");
    setOrders(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id, status) {
    await api.patch(`/admin/orders/${id}/status`, { status });
    load();
  }

  return (
    <div>
      <h2 className="font-serif text-3xl mb-8">Order management</h2>
      <div className="border border-white/10 rounded-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="text-left text-[10px] tracking-widest uppercase text-white/40 border-b border-white/10">
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-20 text-center text-white/35">
                  No orders in the system yet.
                </td>
              </tr>
            )}
            {orders.map((o) => (
              <tr key={o._id} className="border-b border-white/5">
                <td className="px-4 py-3 font-mono text-xs">{o._id.slice(-10)}</td>
                <td className="px-4 py-3">
                  <p>{o.customer}</p>
                  <p className="text-xs text-white/35">{o.email}</p>
                </td>
                <td className="px-4 py-3 text-white/50 text-xs">{new Date(o.date).toLocaleString()}</td>
                <td className="px-4 py-3 text-gold">{formatPrice(o.total)}</td>
                <td className="px-4 py-3">
                  <select
                    className="bg-black border border-white/15 text-xs uppercase py-1.5 px-2"
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
