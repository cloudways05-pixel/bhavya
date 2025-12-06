import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Saathiya Home">
      <span className="logo-icon">S</span>
      <span className="logo-text">Saathiya</span>
    </Link>
  );
}
