import Link from "next/link";

export default function Hero() {
  return (
    <header className="hero">
      <div className="container">
        <h1>India’s trusted matrimony with privacy-first communication</h1>
        <p>Discover relevant matches by community, location, profession, and more.</p>
        <div className="space" />
        <div className="row" style={{ justifyContent: "center" }}>
          <Link className="btn" href="#create">Create Profile</Link>
          <Link className="btn ghost" href="#search">Search Profiles</Link>
        </div>
      </div>
    </header>
  );
}

