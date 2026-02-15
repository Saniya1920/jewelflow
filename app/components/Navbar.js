import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="bg-purple-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">JewelFlow</h1>
        <div className="space-x-4">
          <Link href="/" className="hover:text-purple-200">
            Home
          </Link>
          <Link href="/calculator" className="hover:text-purple-200">
            Calculator
          </Link>
          <Link href="/orders" className="hover:text-purple-200">
            Orders
          </Link>
        </div>
      </div>
    </nav>
  );
}