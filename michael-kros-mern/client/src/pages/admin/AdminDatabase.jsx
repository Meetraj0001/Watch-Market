import { useEffect, useState } from "react";
import api from "../../api/client.js";

export default function AdminDatabase() {
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    api.get("/admin/meta").then((res) => setMeta(res.data));
  }, []);

  return (
    <div>
      <h2 className="font-serif text-3xl mb-1">Database</h2>
      <p className="text-white/45 text-sm mb-10">MongoDB collection document counts (live).</p>
      {meta && (
        <div className="grid sm:grid-cols-2 gap-4 max-w-xl">
          <div className="bg-card border border-white/10 p-5">
            <p className="text-[10px] tracking-widest uppercase text-white/40 mb-2">Database name</p>
            <p className="font-mono text-gold">{meta.dbName}</p>
          </div>
          <div className="bg-card border border-white/10 p-5">
            <p className="text-[10px] tracking-widest uppercase text-white/40 mb-2">Connection state</p>
            <p className="text-sm">{meta.mongoReadyState === 1 ? "Connected" : String(meta.mongoReadyState)}</p>
          </div>
          {Object.entries(meta.collections).map(([k, v]) => (
            <div key={k} className="bg-card border border-white/10 p-5">
              <p className="text-[10px] tracking-widest uppercase text-white/40 mb-2">{k}</p>
              <p className="text-2xl font-semibold">{v}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
