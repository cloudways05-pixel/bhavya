import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import SideMenu from "./SideMenu";

export default function Navbar() {
  const [auth, setAuth] = useState<{ token: string | null; user: any } | null>(null);

  useEffect(() => {
    const t = typeof window !== "undefined" ? localStorage.getItem("saathiya_token") : null;
    const uStr = typeof window !== "undefined" ? localStorage.getItem("saathiya_user") || "{}" : "{}";
    const u = (() => { try { return JSON.parse(uStr); } catch { return {}; } })();
    setAuth({ token: t, user: u });
  }, []);

  function logout() {
    if (typeof window === "undefined") return;
    localStorage.removeItem("saathiya_token");
    localStorage.removeItem("saathiya_user");
    localStorage.removeItem("saathiya_profileId");
    window.location.href = "/login";
  }

  const authed = !!auth?.token;
  const user = auth?.user || {};
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Logo />
        <div className="nav-center">Browse Profiles</div>
        <div className="nav-actions">
          {!authed ? (
            <>
              <Link className="btn small ghost" href="/login">Login</Link>
              <Link className="btn small" href="/signup">Register Free</Link>
            </>
          ) : (
            <>
              <span className="btn small ghost" style={{ cursor: "default" }}>{user?.email || user?.phone || user?.id || "User"}</span>
              <button className="btn small" onClick={logout}>Logout</button>
              <button className="btn small ghost" aria-label="Open menu" onClick={() => setOpen(true)}>Menu</button>
            </>
          )}
        </div>
      </div>
      <SideMenu open={open} onClose={() => setOpen(false)} />
    </nav>
  );
}
