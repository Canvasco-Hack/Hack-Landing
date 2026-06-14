import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-7xl font-black bg-gradient-to-r from-[#FCB216] to-[#E85D24] bg-clip-text text-transparent">
        404
      </p>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="text-white/60 max-w-md">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full border border-white/20 hover:border-[#E85D24] transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
