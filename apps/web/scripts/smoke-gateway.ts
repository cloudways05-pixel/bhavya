import { io } from "socket.io-client";

async function main() {
  const url = (process.env.NEXT_PUBLIC_WS_URL || "http://localhost:4000/chat").trim();
  const s = io(url, { transports: ["websocket"] });
  s.on("connect", () => {
    console.log("connected", s.id);
    s.emit("join", { conversationId: "c_test" });
    setTimeout(() => s.close(), 500);
  });
}

main();

