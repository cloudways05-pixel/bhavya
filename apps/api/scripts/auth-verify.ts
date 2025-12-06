import assert from "node:assert";

const API_URL = process.env.API_URL || "http://localhost:4000";

async function post(path: string, body: any) {
  const res = await fetch(`${API_URL}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return res.json();
}

async function main() {
  const email = `test_${Date.now()}@example.dev`;
  const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`;
  const password = "password123";

  const signup = await post("/auth/signup", { email, phone, password });
  assert(signup.user && signup.token, "Signup should return user and token");

  const okLogin = await post("/auth/login/password", { email, password });
  assert(okLogin.user && okLogin.token, "Password login should succeed");

  const badLogin = await post("/auth/login/password", { email, password: "wrong" });
  assert(badLogin.error, "Bad password should return error");

  const sent = await post("/auth/otp/send", { phone });
  assert(sent.status === "sent", "OTP send should return status sent");
  const code = sent.devCode;
  if (code) {
    const verified = await post("/auth/otp/verify", { phone, code });
    assert(verified.user && verified.token, "OTP verify should succeed in dev");
  }

  // eslint-disable-next-line no-console
  console.log("Auth verification passed");
}

main().catch((e) => { console.error(e); process.exit(1); });

