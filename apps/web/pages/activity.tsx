import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { API_URL } from "../lib/api";

type Counts = {
  accepted: number;
  received: number;
  sent: number;
  shortlisted: number;
  declined: number;
};

export default function Activity() {

  const [counts, setCounts] = useState<Counts>({ accepted: 0, received: 0, sent: 0, shortlisted: 0, declined: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("saathiya_token") : null;
    if (!token) { window.location.href = "/login"; return; }
    hydrateIds();
    load();
  }, []);

  async function hydrateIds() {
    const existing = localStorage.getItem("saathiya_profileId");
    if (existing) return;
    try {
      const res = await fetch(`${API_URL}/profiles`);
      const data = await res.json();
      const first = Array.isArray(data.items) && data.items.length ? data.items[0].id : null;
      if (first) localStorage.setItem("saathiya_profileId", String(first));
    } catch {}
  }

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const profileId = localStorage.getItem("saathiya_profileId") || "";
      const userStr = localStorage.getItem("saathiya_user") || "{}";
      const userId = (() => { try { return JSON.parse(userStr)?.id || ""; } catch { return ""; } })();
      const [interestsRes, shortlistRes] = await Promise.all([
        fetch(`${API_URL}/interests?profileId=${encodeURIComponent(profileId)}`),
        fetch(`${API_URL}/shortlists?userId=${encodeURIComponent(userId)}`)
      ]);
      const interestsData = await interestsRes.json();
      const shortlistData = await shortlistRes.json();
      const items = Array.isArray(interestsData.items) ? interestsData.items : [];
      const accepted = items.filter((i: any) => i.status === "accepted").length;
      const declined = items.filter((i: any) => i.status === "declined").length;
      const sent = items.filter((i: any) => i.status === "sent" && i.senderId === profileId).length;
      const received = items.filter((i: any) => i.status === "sent" && i.receiverId === profileId).length;
      const shortlisted = Array.isArray(shortlistData.items) ? shortlistData.items.length : 0;
      setCounts({ accepted, received, sent, shortlisted, declined });
    } catch (e: any) {
      setError(e?.message || "Failed to load activity");
    } finally {
      setLoading(false);
    }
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
          <section className="feed" style={{ paddingTop: 8 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
              {[
                { label: "Accepted\nInterests", value: counts.accepted },
                { label: "Interests\nReceived", value: counts.received },
                { label: "Interests\nSent", value: counts.sent },
                { label: "Shortlisted\nProfiles", value: counts.shortlisted },
                { label: "Declined\nInterests", value: counts.declined }
              ].map((m, idx) => (
                <div key={idx} className="panel" style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 24, fontWeight: 700 }}>{String(m.value).padStart(2, "0")}</div>
                  <div className="meta" style={{ whiteSpace: "pre-line" }}>{m.label}</div>
                </div>
              ))}
            </div>
            {error ? (
              <div style={{ background: "#fff0f0", border: "1px solid #eaded1", padding: 10, borderRadius: 10, marginTop: 16 }}>
                {error} <button className="btn small ghost" onClick={load}>Retry</button>
              </div>
            ) : null}
            {loading ? (
              <div style={{ marginTop: 20 }} className="privacy">Loading activity…</div>
            ) : (
              <div className="panel" style={{ marginTop: 20 }}>
                <div className="panel-title">Attract more matches!</div>
                <div className="privacy">Here are some tips for you to enhance your profile</div>
              </div>
            )}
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
