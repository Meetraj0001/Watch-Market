import { Link } from "react-router-dom";

export default function Logo({ large = false }) {
  const size = large ? "h-16 w-16 text-2xl" : "h-11 w-11 text-lg";
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0">
      <div
        className={`${size} rounded-full border-2 border-gold flex items-center justify-center font-serif font-bold text-gold`}
      >
        MK
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-serif text-gold ${large ? "text-2xl" : "text-xl"}`}>Michael Kros</span>
        <span className="text-[0.65rem] tracking-[0.25em] text-gold/90 uppercase">Luxury Timepieces</span>
      </div>
    </Link>
  );
}
