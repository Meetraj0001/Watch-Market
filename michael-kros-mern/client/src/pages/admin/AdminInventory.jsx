import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import api from "../../api/client.js";
import SafeImage from "../../components/SafeImage.jsx";
import { formatPrice } from "../../utils/formatPrice.js";

const emptyForm = {
  name: "",
  brand: "",
  model: "",
  category: "Automatic",
  price: 0,
  stock: 1,
  imageUrl: "",
  description: "",
};

export default function AdminInventory() {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [err, setErr] = useState("");

  async function load() {
    const { data } = await api.get("/products");
    setProducts(data);
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setErr("");
    setModalOpen(true);
  }

  function openEdit(p) {
    setEditingId(p._id);
    setForm({
      name: p.name,
      brand: p.brand,
      model: p.model || "",
      category: p.category || "Automatic",
      price: p.price,
      stock: p.stock,
      imageUrl: p.imageUrl,
      description: p.description || "",
    });
    setErr("");
    setModalOpen(true);
  }

  async function save(e) {
    e.preventDefault();
    setErr("");
    try {
      if (editingId) {
        await api.put(`/admin/products/${editingId}`, form);
      } else {
        await api.post("/admin/products", form);
      }
      setModalOpen(false);
      load();
    } catch (ex) {
      setErr(ex.response?.data?.message || "Save failed");
    }
  }

  async function remove(id) {
    if (!confirm("Delete this timepiece?")) return;
    await api.delete(`/admin/products/${id}`);
    load();
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-serif text-3xl">Inventory management</h2>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 px-5 py-2.5 bg-gold text-black text-xs font-bold tracking-[0.15em] uppercase"
        >
          <Plus className="w-4 h-4" />
          Add timepiece
        </button>
      </div>
      <div className="border border-white/10 rounded-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[800px]">
          <thead>
            <tr className="text-left text-[10px] tracking-widest uppercase text-white/40 border-b border-white/10">
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Details</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b border-white/5">
                <td className="px-4 py-3">
                  <SafeImage src={p.imageUrl} alt="" className="w-14 h-14 object-cover rounded-sm" />
                </td>
                <td className="px-4 py-3">
                  <p className="font-serif text-base">{p.name}</p>
                  <p className="text-xs text-white/40">
                    {p.brand} · {p.model || p.reference}
                  </p>
                </td>
                <td className="px-4 py-3 text-gold font-medium">{formatPrice(p.price)}</td>
                <td className="px-4 py-3">
                  <span className="inline-block bg-emerald-900/50 text-emerald-300 text-[10px] tracking-wider uppercase px-2 py-1">
                    {p.stock} units
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button type="button" onClick={() => openEdit(p)} className="p-2 text-white/50 hover:text-gold" aria-label="Edit">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button type="button" onClick={() => remove(p._id)} className="p-2 text-white/50 hover:text-red-400" aria-label="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#121212] border border-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 sticky top-0 bg-[#121212]">
              <h3 className="font-serif text-xl">{editingId ? "Edit timepiece" : "Add new timepiece"}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-2 text-white/40 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              {err && <p className="text-red-400 text-sm">{err}</p>}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  ["name", "Name *"],
                  ["brand", "Brand *"],
                  ["model", "Model *"],
                ].map(([key, label]) => (
                  <div key={key}>
                    <label className="text-[10px] tracking-widest uppercase text-white/40 block mb-1">{label}</label>
                    <input
                      required
                      className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    />
                  </div>
                ))}
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-white/40 block mb-1">Category *</label>
                  <select
                    className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option>Automatic</option>
                    <option>Chronograph</option>
                    <option>Diver</option>
                    <option>Dress</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-white/40 block mb-1">Price (INR) *</label>
                  <input
                    required
                    type="number"
                    min={0}
                    step={0.01}
                    className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-white/40 block mb-1">Stock *</label>
                  <input
                    required
                    type="number"
                    min={0}
                    className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value, 10) || 0 })}
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] tracking-widest uppercase text-white/40 block mb-1">Image URL *</label>
                <input
                  required
                  className="w-full bg-black border border-white/15 px-3 py-2 text-sm"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[10px] tracking-widest uppercase text-white/40 block mb-1">Description</label>
                <textarea
                  rows={4}
                  className="w-full bg-black border border-white/15 px-3 py-2 text-sm resize-none"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2.5 border border-white/30 text-xs tracking-widest uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gold text-black text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(212,175,55,0.35)]"
                >
                  Save timepiece
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
