import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { API_URL } from "../lib/api";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import TrustStrip from "../components/TrustStrip";
import JoinCommunity from "../components/JoinCommunity";
import RichFooter from "../components/RichFooter";
import ReadyCTA from "../components/ReadyCTA";
import CommunityMatch from "../components/CommunityMatch";
import SuccessStories from "../components/SuccessStories";

type Profile = {
  id: string;
  displayName: string;
  age: number;
  religion?: string;
  community?: string;
  caste?: string;
  location?: string;
};

export default function Home() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // removed extra search results state
  const userId = "u_demo";
  const senderProfileId = () => (profiles.length ? profiles[0].id : "p_sender_demo");
  const [creating, setCreating] = useState(false);



  async function load() {
    setLoading(true);
    setError(null);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(`${API_URL}/profiles`, { signal: controller.signal });
      if (!res.ok) throw new Error(`status ${res.status}`);
      const data = await res.json();
      setProfiles(Array.isArray(data.items) ? data.items : []);
    } catch (e) {
      setError("Unable to fetch profiles right now");
      setProfiles([]);
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  }

  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
    load();
  }, []);

  async function handleCreateProfile(form: FormData) {
    setCreating(true);
    const payload = {
      displayName: String(form.get("displayName")),
      age: Number(form.get("age")),
      religion: String(form.get("religion") || ""),
      community: String(form.get("community") || ""),
      caste: String(form.get("caste") || ""),
      location: String(form.get("location") || ""),
    };
    await fetch(`${API_URL}/profiles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await load();
    setCreating(false);
  }

  async function handleAddPhoto(form: FormData) {
    setCreating(true);
    const payload = {
      profileId: String(form.get("profileId")),
      url: String(form.get("url")),
      visibility: String(form.get("visibility")) as "public" | "contacts_only",
    };
    await fetch(`${API_URL}/photos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setCreating(false);
  }

  // removed extra search function

  return (
    <div>
      <Navbar />
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=60)" }} />
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div style={{ display: "inline-block", padding: "6px 10px", background: "#fff6ee", border: "1px solid var(--border)", borderRadius: 9999, fontSize: 12, marginBottom: 10 }}>
                  Premium Matrimonial Platform
                </div>
                <h1>
                  Find Your <span className="highlight">Forever</span>
                </h1>
                <p>
                  Join 10M+ verified profiles on India’s most trusted matrimonial platform. Premium matches, verified profiles, secure connections.
                </p>
                <div className="stats">
                  <div>
                    <div className="stat">10M+</div>
                    <div className="label">Verified Profiles</div>
                  </div>
                  <div>
                    <div className="stat">2.5M+</div>
                    <div className="label">Happy Couples</div>
                  </div>
                  <div>
                    <div className="stat">24/7</div>
                    <div className="label">Support</div>
                  </div>
                </div>
                <div className="cta-row">
                  <button className="btn gold">Start Your Journey</button>
                  <button className="btn light">Browse Profiles</button>
                </div>
              </div>
              <div>
                <div className="quest-card">
                  <div className="quest-title">Begin Your Quest</div>
                  <div className="field-label">LOOKING FOR</div>
                  <div className="form-row">
                    <select className="select"><option>Woman</option><option>Man</option></select>
                  </div>
                  <div className="field-label" style={{ marginTop: 12 }}>AGE</div>
                  <div className="age-row">
                    <input className="input" placeholder="22" />
                    <div style={{ textAlign: "center", color: "var(--muted)" }}>to</div>
                    <input className="input" placeholder="35" />
                  </div>
                  <div className="field-label" style={{ marginTop: 12 }}>RELIGION</div>
                  <div className="form-row"><select className="select"><option>Select</option></select></div>
                  <div className="field-label" style={{ marginTop: 12 }}>LOCATION</div>
                  <div className="form-row"><select className="select"><option>Select</option></select></div>
                  <div className="cta-row" style={{ marginTop: 16 }}>
                    <button className="btn" style={{ width: "100%" }}>Explore Matches</button>
                  </div>
                  <div className="privacy">Your privacy is our priority. All profiles verified.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <TrustStrip />
      </div>

      <CommunityMatch />

      <div className="container">
        <h2 className="section-title">Recently Joined</h2>
        <p className="section-sub">Fresh profiles you might like</p>
        {error ? <p className="section-sub" style={{ color: "#9b1d25" }}>{error}</p> : null}
        <div className="grid">
          {(loading ? Array.from({ length: 6 }, (_, i) => ({ id: `skeleton_${i}`, displayName: "Loading…", age: 0 })) : profiles.slice(0, 6)).map((p) => (
            <ProfileCard
              key={p.id}
              id={p.id}
              displayName={p.displayName}
              age={p.age}
              location={p.location}
              religion={p.religion}
              onShortlist={() => alert(`Shortlisted ${p.displayName}`)}
              onInterest={() => alert(`Interest sent to ${p.displayName}`)}
            />
          ))}
        </div>
      </div>

      <SuccessStories />

      <ReadyCTA />

      <RichFooter />
    </div>
  );
}

