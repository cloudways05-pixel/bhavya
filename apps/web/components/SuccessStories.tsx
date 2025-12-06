export default function SuccessStories() {
  return (
    <section className="stories-section">
      <div className="stories-wrap">
        <h2 className="section-title">Success Stories</h2>
        <p className="section-sub">Real couples, real love</p>
        <div className="stories-grid">
          <div className="story-card">
            <div className="stars">★★★★★</div>
            <p className="quote">“Found our perfect match within 3 months! Grateful forever.”</p>
            <div className="divider" />
            <div className="couple">
              <img src="https://i.pravatar.cc/48?u=priya_arjun" alt="Priya & Arjun" width={40} height={40} style={{ borderRadius: 999 }} />
              <div>
                <div className="couple-name">Priya & Arjun</div>
                <div className="meta">Happy Couple</div>
              </div>
            </div>
          </div>
          <div className="story-card">
            <div className="stars">★★★★★</div>
            <p className="quote">“The most trusted platform. Now happily married!”</p>
            <div className="divider" />
            <div className="couple">
              <img src="https://i.pravatar.cc/48?u=anjali_rohit" alt="Anjali & Rohit" width={40} height={40} style={{ borderRadius: 999 }} />
              <div>
                <div className="couple-name">Anjali & Rohit</div>
                <div className="meta">Happy Couple</div>
              </div>
            </div>
          </div>
          <div className="story-card">
            <div className="stars">★★★★★</div>
            <p className="quote">“Exceeded our expectations. Quality matches only.”</p>
            <div className="divider" />
            <div className="couple">
              <img src="https://i.pravatar.cc/48?u=neha_vikram" alt="Neha & Vikram" width={40} height={40} style={{ borderRadius: 999 }} />
              <div>
                <div className="couple-name">Neha & Vikram</div>
                <div className="meta">Happy Couple</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
