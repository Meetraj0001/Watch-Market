import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import api from "../api/client.js";
import ProductCard from "../components/ProductCard.jsx";
import SafeImage from "../components/SafeImage.jsx";

const BRANDS = ["All Brands", "Rolex", "Patek Philippe", "Audemars Piguet", "Omega", "Vacheron Constantin"];

export default function Collection() {
  const [params, setParams] = useSearchParams();
  const search = params.get("search") || "";
  const brandParam = params.get("brand") || "all";

  const [products, setProducts] = useState([]);
  const [localSearch, setLocalSearch] = useState(search);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    const b = brandParam === "all" ? undefined : brandParam;
    api
      .get("/products", { params: { brand: b, search: search || undefined } })
      .then((res) => setProducts(res.data));
  }, [brandParam, search]);

  const activeBrand = useMemo(() => {
    if (brandParam === "all") return "All Brands";
    return brandParam;
  }, [brandParam]);

  function setBrand(label) {
    const next = new URLSearchParams(params);
    if (label === "All Brands") next.delete("brand");
    else next.set("brand", label);
    setParams(next);
  }

  function applySearch(e) {
    e.preventDefault();
    const next = new URLSearchParams(params);
    if (localSearch.trim()) next.set("search", localSearch.trim());
    else next.delete("search");
    setParams(next);
  }

  function goToApReference(reference) {
    const next = new URLSearchParams(params);
    next.set("brand", "Audemars Piguet");
    next.set("search", reference);
    setParams(next);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col lg:flex-row gap-10">
      <aside className="lg:w-64 shrink-0 space-y-8">
        <div className="flex items-center gap-2 text-white/80">
          <SlidersHorizontal className="w-4 h-4 text-gold" />
          <span className="text-xs tracking-[0.25em] uppercase">Filters</span>
        </div>
        <form onSubmit={applySearch} className="relative">
          <input
            className="w-full bg-surface border border-white/10 py-2.5 pl-3 pr-3 text-sm placeholder:text-white/30"
            placeholder="Search collection..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
        </form>
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-3">Brand</p>
          <ul className="space-y-2">
            {BRANDS.map((b) => (
              <li key={b}>
                <button
                  type="button"
                  onClick={() => setBrand(b)}
                  className={`text-sm tracking-wide ${
                    activeBrand === b ? "text-gold" : "text-white/60 hover:text-white"
                  }`}
                >
                  {b}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="flex-1 min-w-0">
        <p className="text-gold text-[10px] tracking-[0.35em] uppercase mb-2">The collection</p>
        <h1 className="font-serif text-3xl sm:text-4xl mb-4">The Collection</h1>
        <p className="text-white/60 text-sm max-w-2xl mb-10">
          Explore our curated inventory of luxury mechanical watches. Filter by your favorite brands to find the perfect
          timepiece.
        </p>

        <section className="mb-12 border border-gold/25 bg-card/40 p-6 sm:p-8 rounded-sm">
          <p className="text-gold text-[10px] tracking-[0.35em] uppercase mb-2">Audemars Piguet</p>
          <h2 className="font-serif text-xl sm:text-2xl text-white mb-6">Royal Oak vs Royal Oak Offshore</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <article className="flex flex-col">
              <div className="grid grid-cols-2 gap-2">
                <div className="relative overflow-hidden rounded-sm border border-white/10 bg-black/40 col-span-2 sm:col-span-1 aspect-[4/5]">
                  <SafeImage
                    src="/images/royal-oak-watch.jpg"
                    alt="Audemars Piguet Royal Oak 39mm steel watch"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="relative overflow-hidden rounded-sm border border-white/10 bg-black/40 col-span-2 sm:col-span-1 aspect-[4/5]">
                  <SafeImage
                    src="/images/royal-oak-dial.jpg"
                    alt="Royal Oak dial detail"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <h3 className="font-serif text-lg mt-4 text-white">Royal Oak</h3>
              <p className="text-xs text-white/50 mt-1 leading-relaxed">
                39mm Jumbo · 15202ST — the original integrated-bracelet sports watch, slim case and tapisserie dial.
              </p>
              <button
                type="button"
                onClick={() => goToApReference("15202ST")}
                className="mt-4 self-start text-[10px] tracking-[0.2em] uppercase text-gold hover:text-gold-bright"
              >
                View Royal Oak →
              </button>
            </article>
            <article className="flex flex-col">
              <div className="relative overflow-hidden rounded-sm border border-white/10 bg-black/40">
                <SafeImage
                  src="/images/royal-oak-offshore.jpg"
                  alt="Audemars Piguet Royal Oak Offshore 44mm sport watch"
                  className="w-full aspect-[4/5] object-cover object-center"
                />
              </div>
              <h3 className="font-serif text-lg mt-4 text-white">Royal Oak Offshore</h3>
              <p className="text-xs text-white/50 mt-1 leading-relaxed">
                ROO 44mm · 26400SO — bolder case, sport dial, and unmistakable Offshore presence.
              </p>
              <button
                type="button"
                onClick={() => goToApReference("26400SO")}
                className="mt-4 self-start text-[10px] tracking-[0.2em] uppercase text-gold hover:text-gold-bright"
              >
                View Royal Oak Offshore →
              </button>
            </article>
          </div>
        </section>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
        {products.length === 0 && <p className="text-white/40 text-sm mt-8">No pieces match your filters.</p>}
      </div>
    </div>
  );
}
