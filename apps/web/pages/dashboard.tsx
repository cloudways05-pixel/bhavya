import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import DashboardFeedItem from "../components/DashboardFeedItem";
import { API_URL } from "../lib/api";

type Profile = {
  id: string;
  displayName: string;
  age: number;
  religion?: string;
  community?: string;
  caste?: string;
  location?: string;
  height?: string;
  profession?: string;
  income?: string;
  education?: string;
  maritalStatus?: string;
};

export default function Dashboard() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingId, setPendingId] = useState<string | null>(null);


  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("saathiya_token") : null;
    if (!token) {
      window.location.href = "/login";
      return;
    }
    ensureProfileId();
    load();
  }, []);

  async function ensureProfileId() {
    const existing = localStorage.getItem("saathiya_profileId");
    if (existing) return;
    try {
      const res = await fetch(`${API_URL}/profiles`);
      const data = await res.json();
      const first = Array.isArray(data.items) && data.items.length > 0 ? data.items[0].id : null;
      if (first) localStorage.setItem("saathiya_profileId", String(first));
    } catch {}
  }

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/profiles`);
      const data = await res.json();
      setProfiles(Array.isArray(data.items) ? data.items : []);
    } finally {
      setLoading(false);
    }
  }

  async function sendInterest(toProfileId: string, superMode?: boolean) {
    if (pendingId) return;
    const senderId = localStorage.getItem("saathiya_profileId") || "";
    setPendingId(toProfileId);
    try {
      await fetch(`${API_URL}/interests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senderId, receiverId: toProfileId })
      });
      alert(superMode ? "Super Interest sent" : "Interest sent");
    } catch (e) {
      alert("Failed to send interest");
    } finally {
      setPendingId(null);
    }
  }

  async function addShortlist(profileId: string) {
    if (pendingId) return;
    const userStr = localStorage.getItem("saathiya_user") || "{}";
    const userId = (() => { try { return JSON.parse(userStr)?.id || ""; } catch { return ""; } })();
    setPendingId(profileId);
    try {
      await fetch(`${API_URL}/shortlists`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, profileId })
      });
      alert("Profile shortlisted");
    } catch {
      alert("Failed to shortlist");
    } finally {
      setPendingId(null);
    }
  }

  function openChat(profileId: string) {
    window.location.href = `/messages?to=${encodeURIComponent(profileId)}`;
  }

  return (
    <div>
      <Navbar />
      <main className="container">
        <div className="filters">
          <button className="chip">Filters</button>
          <button className="chip">Just Joined</button>
        </div>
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
            {(loading ? Array.from({ length: 3 }, (_, i) => ({ id: `s${i}`, displayName: "Loading…", age: 0 })) : profiles.slice(0, 6)).map((p) => (
              <DashboardFeedItem
                key={p.id}
                profile={p as Profile}
                pending={pendingId === p.id}
                onInterest={(id) => sendInterest(id)}
                onSuperInterest={(id) => sendInterest(id, true)}
                onShortlist={(id) => addShortlist(id)}
                onChat={(id) => openChat(id)}
                skeleton={loading}
              />
            ))}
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
