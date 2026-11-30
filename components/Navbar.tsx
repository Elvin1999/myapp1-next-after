import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-700 bg-slate-900">
      <div
        className="mx-auto flex max-w-6xl flex-wrap
       items-center justify-between gap-4 p-5"
      >
        <Link href="/" className="text-2xl font-bold text-blue-400">
          TechStore
        </Link>

        <div className="flex flex-wrap gap-5 text-blue-400">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/about">About</Link>
        </div>
      </div>
    </nav>
  );
}
