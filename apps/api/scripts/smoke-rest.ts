import "dotenv/config";

const API = process.env.WEB_URL ? process.env.WEB_URL.replace(/\/$/, "") : `http://localhost:${process.env.PORT || 4000}`;

async function main() {
  const res = await fetch(`${API}/ready`);
  console.log("ready", res.status);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
