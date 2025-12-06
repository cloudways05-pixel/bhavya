export default function CommunityMatch() {
  return (
    <section className="community-section">
      <div className="community-wrap">
        <div className="community-card">
          <div className="community-title">Find Your Community Match</div>
          <div className="community-grid">
            <div>
              <div className="field-label">RELIGION</div>
              <select className="select"><option>Hindu</option><option>Muslim</option><option>Sikh</option><option>Christian</option></select>
            </div>
            <div>
              <div className="field-label">PROFESSION</div>
              <select className="select"><option>Engineer</option><option>Doctor</option><option>Designer</option><option>Teacher</option></select>
            </div>
            <div>
              <div className="field-label">LOCATION</div>
              <select className="select"><option>Mumbai</option><option>Delhi</option><option>Bengaluru</option><option>Pune</option></select>
            </div>
            <div>
              <div className="field-label">EDUCATION</div>
              <select className="select"><option>Bachelor's</option><option>Master's</option><option>PhD</option></select>
            </div>
          </div>
          <button className="btn" style={{ width: "100%", marginTop: 14 }}>Discover Matches</button>
        </div>

        <div className="stat-cards">
          <div className="stat-card">
            <div style={{ fontSize: 28 }}>👥</div>
            <div className="stat-num">10M+</div>
            <div className="meta">Verified Members</div>
          </div>
          <div className="stat-card">
            <div style={{ fontSize: 28 }}>💖</div>
            <div className="stat-num">2.5M+</div>
            <div className="meta">Success Stories</div>
          </div>
          <div className="stat-card">
            <div style={{ fontSize: 28 }}>✓</div>
            <div className="stat-num">98%</div>
            <div className="meta">Verified Profiles</div>
          </div>
          <div className="stat-card">
            <div style={{ fontSize: 28 }}>🎧</div>
            <div className="stat-num">24/7</div>
            <div className="meta">Premium Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}

