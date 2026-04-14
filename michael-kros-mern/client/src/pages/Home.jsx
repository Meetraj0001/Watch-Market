import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client.js";
import ProductCard from "../components/ProductCard.jsx";
import SafeImage from "../components/SafeImage.jsx";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.get("/products", { params: { limit: 4 } }).then((res) => setFeatured(res.data));
  }, []);

  return (
    <>
      <section
        className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center text-center px-6 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/hero-movement.jpg)" }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-3xl">
          <h1 className="font-serif text-4xl sm:text-6xl text-white leading-tight">
            Mastery of
            <br />
            <span className="text-gold italic text-5xl sm:text-7xl">Time</span>
          </h1>
          <p className="mt-6 text-sm sm:text-base text-white/80 font-sans tracking-wide max-w-xl mx-auto">
            Discover our curated collection of exceptional mechanical timepieces. Heritage, precision, and uncompromised
            luxury.
          </p>
          <Link
            to="/collection"
            className="inline-block mt-10 px-10 py-3 bg-gold text-black text-xs font-bold tracking-[0.25em] uppercase hover:bg-gold-bright transition"
          >
            Explore collection
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 border-t border-white/5">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-gold text-[10px] tracking-[0.35em] uppercase mb-3">Audemars Piguet</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">Royal Oak</h2>
            <p className="text-white/65 text-sm leading-relaxed mb-6 max-w-md">
              The 1972 icon — octagonal bezel, integrated bracelet, and tapisserie dial. A steel sports watch that
              redefined luxury.
            </p>
            <Link
              to="/collection?brand=Audemars%20Piguet&search=15202ST"
              className="inline-block text-[10px] font-semibold tracking-[0.25em] uppercase text-gold border border-gold/50 px-6 py-3 hover:bg-gold hover:text-black transition"
            >
              View Royal Oak
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-3 max-w-xl mx-auto lg:mx-0 lg:ml-auto">
              <div className="relative rounded-sm overflow-hidden border border-gold/20 bg-card col-span-2 sm:col-span-1 aspect-[4/5]">
                <SafeImage
                  src="/images/royal-oak-watch.jpg"
                  alt="Audemars Piguet Royal Oak on the wrist"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="relative rounded-sm overflow-hidden border border-gold/20 bg-card col-span-2 sm:col-span-1 aspect-[4/5]">
                <SafeImage
                  src="/images/royal-oak-dial.jpg"
                  alt="Royal Oak dial and finishing detail"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/35 mt-3 text-center lg:text-right max-w-xl lg:ml-auto">
              Full watch · Dial detail
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-gold text-[10px] tracking-[0.35em] uppercase mb-2">Curated selection</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">Featured timepieces</h2>
          </div>
          <Link to="/collection" className="text-xs tracking-[0.2em] uppercase text-white/70 hover:text-white">
            View all →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{featured.map((p) => <ProductCard key={p._id} product={p} />)}</div>
      </section>
    </>
  );
}
