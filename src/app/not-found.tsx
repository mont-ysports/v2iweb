import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-brand-black flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-8">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto opacity-20">
          <path d="M2 4L16 28L30 4" stroke="#C9A86A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 4H24" stroke="#C9A86A" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      <p className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase mb-4">
        404
      </p>
      <h1 className="font-montserrat text-4xl sm:text-5xl font-black text-brand-white uppercase tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className="font-inter text-base text-brand-white/40 leading-relaxed max-w-sm mb-10">
        The page you&apos;re looking for doesn&apos;t exist. But the collection always does.
      </p>

      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors"
        >
          Shop Collection
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-white/20 text-brand-white font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:border-brand-gold hover:text-brand-gold transition-colors"
        >
          Go Home
        </Link>
      </div>

      <div className="mt-16 pt-12 border-t border-white/5 max-w-sm mx-auto text-center">
        <p className="font-inter text-xs text-brand-white/20 italic">
          &ldquo;I will instruct you and teach you in the way you should go.&rdquo; — Psalm 32:8
        </p>
      </div>
    </div>
  );
}
