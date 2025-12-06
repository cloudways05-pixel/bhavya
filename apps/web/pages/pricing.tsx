import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Pricing() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <h1 className="section-title">Plans</h1>
        <div className="grid">
          <div className="card">
            <h3>Free</h3>
            <div className="meta">Browse profiles, limited chat</div>
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn">Choose</button>
            </div>
          </div>
          <div className="card">
            <h3>Plus</h3>
            <div className="meta">View contact details, higher visibility</div>
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn">Choose</button>
            </div>
          </div>
          <div className="card">
            <h3>Premium</h3>
            <div className="meta">Unlimited chat & calls, priority placement</div>
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn">Choose</button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

