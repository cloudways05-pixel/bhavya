function trimEndSlash(x: string) {
  return x.replace(/\/+$/, "");
}

function isLocalHost(host: string) {
  return host === "localhost" || host === "127.0.0.1";
}

export function getApiBase() {
  const env = (process.env.NEXT_PUBLIC_API_URL || "").trim();
  if (env) return trimEndSlash(env);
  if (typeof window !== "undefined") {
    return isLocalHost(window.location.hostname) ? "http://localhost:4000" : "";
  }
  return "http://localhost:4000";
}

export const API_URL = getApiBase();
export function needsApiConfig() {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") return false;
  return !API_URL;
}
