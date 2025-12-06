import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Help() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <h1 className="section-title">Help & FAQ</h1>
        <div className="grid">
          <div className="card"><h3>Privacy Controls</h3><div className="meta">Manage profile and photo visibility</div></div>
          <div className="card"><h3>Verification</h3><div className="meta">Upload ID and track status</div></div>
          <div className="card"><h3>Contact & Support</h3><div className="meta">Email or chat with our team</div></div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

