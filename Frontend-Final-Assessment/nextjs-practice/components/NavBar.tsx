import Link from "next/link";

export default function NavBar() {
  return (
    <nav aria-label="Main navigation">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}
