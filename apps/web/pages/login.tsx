import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { API_URL } from "../lib/api";
import ConfigBanner from "../components/ConfigBanner";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();


  useEffect(() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get("token");
    if (token) {
      localStorage.setItem("saathiya_token", token);
      router.replace("/dashboard");
    }
  }, [router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!API_URL) { setError("API is not configured. Set NEXT_PUBLIC_API_URL."); return; }
    const form = new FormData(e.currentTarget as HTMLFormElement);
    const raw = String(form.get("email") || "");
    const identifier = raw.trim().split(/\s+/)[0];
    const password = String(form.get("password") || "");
    if (!identifier) { setError("Please enter your email or ID"); return; }
    if (!password) { setError("Please enter your password"); return; }
    setLoading(true);
    try {
      const payload = identifier.includes("@") ? { email: identifier, password } : { id: identifier, password };
      const res = await fetchWithTimeout(`${API_URL}/auth/login/password`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) {
        throw new Error(`Server error (${res.status})`);
      }
      const data = await res.json();
      if (data.error) { setError("Invalid credentials"); }
      else {
        if (data.token) { localStorage.setItem("saathiya_token", data.token); localStorage.setItem("saathiya_user", JSON.stringify(data.user)); }
        router.replace("/dashboard");
      }
    } catch (e: any) {
      const msg = String(e?.message || "Login failed");
      if (/Failed to fetch|NetworkError|TypeError/i.test(msg)) setError("Unable to reach server. Please try again.");
      else setError(msg);
    } finally {
      setLoading(false);
    }
  }

  const [otpMode, setOtpMode] = useState(false);
  const [otpPhone, setOtpPhone] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpDevCode, setOtpDevCode] = useState<string | null>(null);

  async function handleOtpSend() {
    setError(null);
    if (!otpPhone) { setError("Please enter your mobile number"); return; }
    if (!API_URL) { setError("API is not configured. Set NEXT_PUBLIC_API_URL."); return; }
    try {
      const res = await fetchWithTimeout(`${API_URL}/auth/otp/send`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: otpPhone }) });
      if (!res.ok) throw new Error(`Server error (${res.status})`);
      const data = await res.json();
      if (data.status === "sent") { setOtpSent(true); setOtpDevCode(data.devCode || null); }
      else { setError("Failed to send OTP"); }
    } catch (e: any) {
      const msg = String(e?.message || "Failed to send OTP");
      if (/Failed to fetch|NetworkError|TypeError/i.test(msg)) setError("Unable to reach server. Please try again.");
      else setError(msg);
    }
  }

  async function handleOtpVerify() {
    setError(null);
    if (!otpCode) { setError("Enter the OTP"); return; }
    if (!API_URL) { setError("API is not configured. Set NEXT_PUBLIC_API_URL."); return; }
    try {
      const res = await fetchWithTimeout(`${API_URL}/auth/otp/verify`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: otpPhone, code: otpCode }) });
      if (!res.ok) throw new Error(`Server error (${res.status})`);
      const data = await res.json();
      if (data.error) { setError("Invalid OTP"); }
      else {
        if (data.token) { localStorage.setItem("saathiya_token", data.token); localStorage.setItem("saathiya_user", JSON.stringify(data.user)); }
        router.replace("/dashboard");
      }
    } catch (e: any) {
      const msg = String(e?.message || "OTP verification failed");
      if (/Failed to fetch|NetworkError|TypeError/i.test(msg)) setError("Unable to reach server. Please try again.");
      else setError(msg);
    }
  }

  async function handleGoogleLogin() {
    try {
      if (!API_URL) { setError("API is not configured. Set NEXT_PUBLIC_API_URL."); return; }
      window.location.href = `${API_URL}/auth/google`;
    } catch {
      setError("Google OAuth not configured");
    }
  }

  function fetchWithTimeout(url: string, options: any, ms = 5000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), ms);
    return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(id));
  }

  return (
    <div>
      <Navbar />
      <main className="container">
        <ConfigBanner />
        <h1 className="section-title">Login to Saathiya</h1>
        <div className="panel" style={{ maxWidth: 420, margin: "0 auto" }}>
          {error ? <div style={{ background: "#fff0f0", border: "1px solid #eaded1", padding: 10, borderRadius: 10, marginBottom: 12 }}>{error}</div> : null}
          <form onSubmit={handleSubmit}>
            <div className="fields">
              <input className="input" name="email" type="text" placeholder="Email or Member ID" />
              <div className="input-icon-wrap">
                <input className="input" name="password" type={showPassword ? "text" : "password"} placeholder="Password" />
                <button type="button" className="icon-btn" aria-label="Toggle password" onClick={() => setShowPassword(v => !v)}>{showPassword ? "🙈" : "👁️"}</button>
              </div>
            </div>
            <div style={{ marginTop: 8 }}>
              <a href="/help" className="muted-link">Forgot/Set a new Password</a>
            </div>
            {!otpMode && (
              <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
                <button className="btn" type="submit" disabled={loading}>{loading ? "Logging in..." : "Login with Password"}</button>
                <button className="btn ghost" type="button" onClick={() => setOtpMode(true)}>Login with OTP</button>
                <button className="btn light" type="button" onClick={handleGoogleLogin}><span style={{ marginRight: 8 }}>🟢</span>Continue with Google</button>
              </div>
            )}
            {otpMode && (
              <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
                <input className="input" placeholder="Mobile No." value={otpPhone} onChange={(e) => setOtpPhone(e.target.value)} />
                {!otpSent ? (
                  <button className="btn" type="button" onClick={handleOtpSend}>Send OTP</button>
                ) : (
                  <>
                    {otpDevCode ? <div className="privacy">Dev code: {otpDevCode}</div> : null}
                    <input className="input" placeholder="Enter OTP" value={otpCode} onChange={(e) => setOtpCode(e.target.value)} />
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn" type="button" onClick={handleOtpVerify}>Verify OTP</button>
                      <button className="btn ghost" type="button" onClick={() => { setOtpSent(false); setOtpCode(""); setOtpDevCode(null); }}>Resend</button>
                    </div>
                  </>
                )}
                <button className="btn light" type="button" onClick={() => setOtpMode(false)}>Back to Password</button>
              </div>
            )}
          </form>
          <div style={{ textAlign: "center", marginTop: 14 }}>
            <span style={{ color: "#745d4f" }}>New to Saathiya? </span>
            <a href="/signup" className="link-red">Register Now</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
