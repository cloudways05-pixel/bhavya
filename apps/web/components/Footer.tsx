import Logo from "./Logo";

export default function Footer() {
  return (
    <footer style={{ marginTop: 40, padding: "24px", borderTop: "1px solid rgba(138,160,194,0.15)" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Logo />
        <div className="meta">© {new Date().getFullYear()} Saathiya. All rights reserved.</div>
      </div>
    </footer>
  );
}
