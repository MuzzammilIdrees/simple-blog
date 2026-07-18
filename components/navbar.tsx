import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b-4 border-black p-6 text-2xl font-bold flex justify-between">
      <div className="flex gap-8">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/create" className="text-blue-600 hover:underline">Write a Blog</Link>
      </div>
      <span>My Simple Blog</span>
    </nav>
  );
}