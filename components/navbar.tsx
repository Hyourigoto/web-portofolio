import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="font-bold text-lg text-black">
          My Portfolio
        </Link>
        <div className="flex gap-4">
          <Link href="/about" className="text-black hover:text-gray-700">
            About
          </Link>
          <Link href="/portfolio" className="text-black hover:text-gray-700">
            Portfolio
          </Link>
          <Link href="/sertifikat" className="text-black hover:text-gray-700">
            Certificate
          </Link>
        </div>
      </div>
    </nav>
  );
}
