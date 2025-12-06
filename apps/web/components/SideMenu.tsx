import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SideMenu({ open, onClose }: Props) {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const uStr = typeof window !== "undefined" ? localStorage.getItem("saathiya_user") || "{}" : "{}";
    const u = (() => { try { return JSON.parse(uStr); } catch { return {}; } })();
    setUser(u);
  }, []);

  if (!open) return null;

  return (
    <div className="sheet">
      <div className="sheet-overlay" onClick={onClose} />
      <aside className="sheet-panel">
        <div>
          <div className="sheet-header">
            <div className="avatar" />
            <div>
              <div style={{ fontWeight: 700 }}>{user?.email || user?.phone || "Member"}</div>
              <div className="meta">ID – {user?.id || "TWUSR"}</div>
            </div>
          </div>
          <button className="btn" style={{ width: "100%", marginTop: 12 }}>Upgrade Membership</button>
        </div>
        <div className="sheet-content">
          <ul className="benefits" style={{ gap: 8 }}>
            <li><a className="side-link" href="/dashboard">Edit Profile</a></li>
            <li><a className="side-link" href="/search">Partner Preferences</a></li>
            <li><a className="side-link" href="#">Astrology Services</a></li>
            <li><a className="side-link" href="#">Phonebook</a></li>
            <li><a className="side-link" href="#">Account & Settings</a></li>
            <li><a className="side-link" href="#">Safety Centre</a></li>
            <li><a className="side-link" href="#">Help & Support</a></li>
            <li><a className="side-link" href="#">Success Stories</a></li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
