export default function Loading() {
  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-brand-gold/20 border-t-brand-gold rounded-full animate-spin" />
        <p className="font-montserrat text-xs text-brand-white/20 uppercase tracking-widest">
          Loading...
        </p>
      </div>
    </div>
  );
}
