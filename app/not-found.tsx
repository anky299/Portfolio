import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#030712] text-slate-100 p-4 font-sans">
      <h2 className="font-heading text-4xl font-extrabold text-sky-400 mb-2">404 - Page Not Found</h2>
      <p className="text-slate-400 font-mono-code text-sm mb-6">The requested resource could not be found.</p>
      <Link
        href="/"
        className="px-4 py-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono-code text-xs font-bold hover:bg-sky-500/20 transition-colors"
      >
        RETURN HOME
      </Link>
    </div>
  );
}
