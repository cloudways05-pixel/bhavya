import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import { API_URL } from "../lib/api";

type Profile = {
  id: string;
  displayName: string;
  age: number;
  location?: string;
  religion?: string;
};

export default function Search() {

  const [ageMin, setAgeMin] = useState(18);
  const [ageMax, setAgeMax] = useState(23);
  const [religions, setReligions] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [results, setResults] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("saathiya_token") : null;
    if (!token) { window.location.href = "/login"; }
  }, []);

  const queryUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set("age_min", String(ageMin));
    params.set("age_max", String(ageMax));
    if (location) params.set("location", location);
    if (religions[0]) params.set("religion", religions[0]);
    return `${API_URL}/search?${params.toString()}`;
  }, [API_URL, ageMin, ageMax, location, religions]);

  async function runSearch() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(queryUrl);
      const data = await res.json();
      setResults(Array.isArray(data.items) ? data.items : []);
      const urlParams = new URLSearchParams();
      urlParams.set("age_min", String(ageMin));
      urlParams.set("age_max", String(ageMax));
      if (location) urlParams.set("location", location);
      if (religions[0]) urlParams.set("religion", religions[0]);
      history.replaceState(null, "", `/search?${urlParams.toString()}`);
    } catch (e: any) {
      setError(e?.message || "Search failed");
    } finally {
      setLoading(false);
    }
  }

  async function shortlist(profileId: string) {
    const userStr = localStorage.getItem("saathiya_user") || "{}";
    const userId = (() => { try { return JSON.parse(userStr)?.id || ""; } catch { return ""; } })();
    await fetch(`${API_URL}/shortlists`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId, profileId }) });
    alert("Profile shortlisted");
  }

  async function interest(profileId: string) {
    const senderId = localStorage.getItem("saathiya_profileId") || "";
    await fetch(`${API_URL}/interests`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ senderId, receiverId: profileId }) });
    alert("Interest sent");
  }

  function toggleReligion(value: string) {
    setReligions((prev) => (prev.includes(value) ? prev.filter((r) => r !== value) : [...prev, value]));
  }

  return (
    <div>
      <Navbar />
      <main className="container">
        <div className="dashboard-grid">
          <aside className="sidebar">
            <div className="avatar" />
            <div className="side-name">Hi User…!</div>
            <div className="side-links">
              <a className="side-link" href="/dashboard">Matches</a>
              <a className="side-link" href="/activity">Activity</a>
              <a className="side-link" href="/search">Search</a>
              <a className="side-link" href="/messages">Messenger</a>
            </div>
          </aside>
          <section className="feed">
            <div className="panel" style={{ marginBottom: 16 }}>
              <div className="panel-title">Search by Criteria</div>
              <div className="fields" style={{ display: "grid", gap: 10 }}>
                <div className="row" style={{ gap: 8 }}>
                  <input className="input" type="number" value={ageMin} onChange={(e) => setAgeMin(Number(e.target.value || 0))} placeholder="Age min" />
                  <input className="input" type="number" value={ageMax} onChange={(e) => setAgeMax(Number(e.target.value || 0))} placeholder="Age max" />
                </div>
                <div className="row" style={{ gap: 8 }}>
                  <input className="input" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" />
                </div>
                <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                  {["Hindu", "Muslim", "Sikh", "Christian", "Buddhist"].map((r) => (
                    <button key={r} className={`chip${religions.includes(r) ? " active" : ""}`} onClick={() => toggleReligion(r)}>{r}</button>
                  ))}
                </div>
                <button className="btn" type="button" onClick={runSearch}>{loading ? "Searching…" : "Show Me Profiles"}</button>
              </div>
            </div>
            {error ? <div style={{ background: "#fff0f0", border: "1px solid #eaded1", padding: 10, borderRadius: 10 }}>{error}</div> : null}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
              {results.map((p) => (
                <ProfileCard
                  key={p.id}
                  id={p.id}
                  displayName={p.displayName}
                  age={p.age}
                  location={p.location}
                  religion={p.religion}
                  onShortlist={() => shortlist(p.id)}
                  onInterest={() => interest(p.id)}
                />
              ))}
            </div>
            {(!loading && results.length === 0) ? <div className="privacy" style={{ marginTop: 12 }}>No profiles found</div> : null}
          </section>
          <aside className="right-panel">
            <div className="panel">
              <div className="panel-title">You are missing out on the premium benefits!</div>
              <ul className="benefits">
                <li>Get upto 3x more profile views</li>
                <li>Unlimited voice & video calls</li>
                <li>Get access to contact details</li>
                <li>Perform unlimited searches</li>
              </ul>
              <button className="btn">Upgrade now</button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
