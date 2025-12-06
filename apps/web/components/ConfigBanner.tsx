import { needsApiConfig } from "../lib/api";

export default function ConfigBanner() {
  const show = typeof window !== "undefined" && needsApiConfig();
  if (!show) return null;
  return (
    <div style={{ background: "#fff0f0", border: "1px solid #eaded1", padding: 10, borderRadius: 10, marginBottom: 12 }}>
      API is not configured for this environment. Set NEXT_PUBLIC_API_URL to your public API.
    </div>
  );
}

