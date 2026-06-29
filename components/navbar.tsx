import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b-4 border-black p-6 text-2xl font-bold flex justify-between">
      <Link href="/">Home</Link>
      <span>My Simple Blog</span>
    </nav>
  );
}