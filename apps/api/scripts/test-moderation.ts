import "dotenv/config";
import { ModerationService } from "../src/services/moderation.service";

async function main() {
  const m = new ModerationService();
  const pii1 = m.checkContent("Call me at +91-9876543210");
  const pii2 = m.checkContent("Email: test@example.com");
  const clean = m.checkContent("Hello there");
  console.log({ pii1, pii2, clean });
  const user = "u_test";
  for (let i = 0; i < 5; i++) console.log(m.checkRateLimit(user));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

