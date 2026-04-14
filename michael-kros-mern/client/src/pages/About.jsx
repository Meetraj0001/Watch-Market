import SafeImage from "../components/SafeImage.jsx";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-gold text-[10px] tracking-[0.35em] uppercase mb-3">Est. 1989</p>
        <h1 className="font-serif text-3xl sm:text-4xl mb-6">Three decades of timeless excellence</h1>
        <div className="space-y-4 text-white/75 text-sm leading-relaxed">
          <p>
            Michael Kros began as an intimate boutique on the shores of Lake Geneva, where collectors sought rare references
            and uncompromising craft.
          </p>
          <p>
            Today we curate pre-owned and limited-production pieces from the world&apos;s finest maisons, each authenticated
            by our WOSTEP-certified horologists.
          </p>
          <p>
            Our clients span more than forty countries — united by a passion for mechanical artistry and provenance you can
            trust.
          </p>
        </div>
      </div>
      <div className="relative">
        <SafeImage
          src="/images/about-watch.jpg"
          alt="Luxury chronograph"
          className="w-full rounded-sm object-cover aspect-[4/5]"
        />
        <div className="absolute bottom-6 left-6 bg-gold/90 text-black px-4 py-3 text-sm font-semibold">
          <span className="text-2xl font-serif">35+</span> years of excellence
        </div>
      </div>
    </div>
  );
}
