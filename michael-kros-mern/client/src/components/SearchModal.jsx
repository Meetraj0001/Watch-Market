import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import api from "../api/client.js";
import SafeImage from "./SafeImage.jsx";

export default function SearchModal({ open, onClose }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(async () => {
      if (!q.trim()) {
        setResults([]);
        return;
      }
      const { data } = await api.get("/products", { params: { search: q.trim() } });
      setResults(data.slice(0, 8));
    }, 250);
    return () => clearTimeout(t);
  }, [q, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-card border border-white/10 rounded-sm shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2 border-b border-white/10 px-4">
          <input
            autoFocus
            className="flex-1 bg-transparent py-4 text-sm placeholder:text-white/30"
            placeholder="Search collection..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && q.trim()) {
                navigate(`/collection?search=${encodeURIComponent(q.trim())}`);
                onClose();
              }
            }}
          />
          <button type="button" onClick={onClose} className="p-2 text-white/50 hover:text-white" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
        <ul className="max-h-80 overflow-y-auto">
          {results.map((p) => (
            <li key={p._id}>
              <button
                type="button"
                className="w-full text-left px-4 py-3 hover:bg-white/5 flex gap-3 items-center"
                onClick={() => {
                  navigate(`/collection?search=${encodeURIComponent(p.name)}`);
                  onClose();
                }}
              >
                <SafeImage src={p.imageUrl} alt="" className="w-12 h-12 object-cover rounded-sm" />
                <div>
                  <p className="text-sm font-serif">{p.name}</p>
                  <p className="text-xs text-white/40">{p.brand}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
