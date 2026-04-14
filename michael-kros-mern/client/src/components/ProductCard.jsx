import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import SafeImage from "./SafeImage.jsx";
import { formatPrice } from "../utils/formatPrice.js";

export default function ProductCard({ product, showAdd = true }) {
  const { addItem } = useCart();
  return (
    <article className="bg-card border border-white/5 rounded-sm overflow-hidden flex flex-col group">
      <Link to={`/collection?highlight=${product._id}`} className="relative block aspect-[4/5] bg-black/50">
        {product.lowStock && (
          <span className="absolute top-3 left-3 z-10 text-[10px] tracking-widest uppercase text-gold border border-gold px-2 py-0.5">
            Low stock
          </span>
        )}
        <SafeImage
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition duration-500"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1 gap-2">
        <p className="text-[10px] tracking-[0.2em] uppercase text-white/50">{product.brand}</p>
        <h3 className="font-serif text-lg text-white leading-snug">{product.name}</h3>
        <p className="text-xs text-white/40">{product.model || product.reference}</p>
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <span className="text-gold font-semibold">{formatPrice(product.price)}</span>
          {showAdd && product.stock > 0 && (
            <button
              type="button"
              onClick={() => addItem(product, 1)}
              className="text-[10px] tracking-[0.2em] uppercase text-white hover:text-gold transition"
            >
              Add to cart
            </button>
          )}
          {product.stock <= 0 && <span className="text-xs text-white/40">Sold out</span>}
        </div>
      </div>
    </article>
  );
}
