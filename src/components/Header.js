import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-purple-900 text-white py-4 px-6 md:px-12 flex justify-between items-center shadow-md">
      <div className="text-xl font-bold tracking-wide">
        <Link href="/">Ananta Veda School</Link>
      </div>
      <nav>
        <ul className="flex space-x-6 font-medium">
          <li><Link href="/" className="hover:text-yellow-400 transition">Home</Link></li>
          <li><Link href="/about" className="hover:text-yellow-400 transition">About Us</Link></li>
          <li><Link href="/admissions" className="hover:text-yellow-400 transition">Admissions</Link></li>
          <li><Link href="/contact" className="hover:text-yellow-400 transition">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}