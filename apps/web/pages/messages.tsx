import { useEffect, useMemo, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import Navbar from "../components/Navbar";
import { API_URL } from "../lib/api";

type Msg = { id: string; threadId: string; senderId: string; receiverId: string; content: string; createdAt: number };
type Conversation = { id: string; userAId: string; userBId: string; status: string; unreadCountA: number; unreadCountB: number; lastMessageAt?: string | null };

export default function Messages() {

  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const to = params.get("to") || "";
  const [messages, setMessages] = useState<Msg[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const [typing, setTyping] = useState<{ userId?: string; active?: boolean }>({});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const meProfileId = typeof window !== "undefined" ? (localStorage.getItem("saathiya_profileId") || "") : "";
  const threadId = useMemo(() => {
    if (!to || !meProfileId) return "";
    return [to, meProfileId].sort().join("_");
  }, [to, meProfileId]);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("saathiya_token") : null;
    if (!token) { window.location.href = "/login"; return; }
    load();
    setupSocket();
  }, [threadId]);

  function setupSocket() {
    if (!to || !meProfileId) return;
    const url = (process.env.NEXT_PUBLIC_WS_URL || "").trim();
    const s = io(url || "http://localhost:4000/chat", { transports: ["websocket"] });
    socketRef.current = s;
    const conv = conversations.find(c => [c.userAId, c.userBId].includes(to));
    if (conv) s.emit("join", { conversationId: conv.id });
    s.on("message:new", (payload: any) => {
      if (payload?.message) setMessages(prev => [...prev, payload.message]);
    });
    s.on("typing", (payload: any) => setTyping(payload));
  }

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const inboxRes = await fetch(`${API_URL}/conversations`, { headers: { "x-user-id": meProfileId } });
      const inboxData = await inboxRes.json();
      const convos: Conversation[] = Array.isArray(inboxData.items) ? inboxData.items : [];
      setConversations(convos);
      if (to) {
        const convo = convos.find(c => [c.userAId, c.userBId].includes(to));
        if (convo) {
          const res = await fetch(`${API_URL}/conversations/${convo.id}/messages`);
          const data = await res.json();
          setMessages(Array.isArray(data.items) ? data.items : []);
          const lastId = (Array.isArray(data.items) && data.items.length) ? data.items[data.items.length - 1].id : undefined;
          if (lastId) {
            try {
              await fetch(`${API_URL}/messages/${lastId}/receipt`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "seen", viewerId: meProfileId, conversationId: convo.id }) });
            } catch {}
          }
        } else {
          setMessages([]);
        }
      } else {
        setMessages([]);
      }
    } catch (e: any) {
      setError(e?.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  }

  async function send() {
    if (!input.trim()) return;
    const senderId = meProfileId;
    const receiverId = to;
    setInput("");
    try {
      const clientMsgId = `cmid_${Date.now()}`;
      const res = await fetch(`${API_URL}/messages`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ senderId, receiverId, content: input.trim(), clientMsgId }) });
      const data = await res.json();
      if (data?.error) {
        setError(
          data.error === "blocked" ? "You cannot message this user." :
          data.error === "not_allowed" ? "Messaging is allowed only after mutual match or policy." :
          data.error === "rate_limit" ? "You're sending too fast — try later." :
          data.error === "pii" ? "Contact info hidden — verify to share." :
          data.error === "profanity" ? "Message flagged — please edit." :
          "Failed to send"
        );
        return;
      }
      const m = data?.message;
      if (m) setMessages((prev) => [...prev, m]);
    } catch {}
  }

  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setInput(val);
    const conv = conversations.find(c => [c.userAId, c.userBId].includes(to));
    if (socketRef.current && conv) {
      socketRef.current.emit("typing:start", { conversationId: conv.id, userId: meProfileId });
      setTimeout(() => socketRef.current?.emit("typing:stop", { conversationId: conv.id, userId: meProfileId }), 800);
    }
  }

  return (
    <div>
      <Navbar />
      <main className="container">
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
            <div className="panel" style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", gap: 16 }}>
                <button className="chip active">Acceptances</button>
                <button className="chip">Interests</button>
                <button className="chip">Calls</button>
              </div>
            </div>
            {error ? <div style={{ background: "#fff0f0", border: "1px solid #eaded1", padding: 10, borderRadius: 10 }}>{error}</div> : null}
            {loading ? (
              <div className="privacy">Loading…</div>
            ) : (
              <>
                {!to ? (
                  <div className="panel">
                    <div className="panel-title">My Conversations</div>
                    <div style={{ display: "grid", gap: 8 }}>
                      {conversations.length === 0 ? (
                        <div className="privacy">Start a chat from dashboard or search</div>
                      ) : (
                        conversations.map((c) => {
                          const partner = c.userAId === meProfileId ? c.userBId : c.userAId;
                          const unread = c.userAId === meProfileId ? c.unreadCountA : c.unreadCountB;
                          return (
                            <a key={c.id} className="card" href={`/messages?to=${encodeURIComponent(partner)}`}>
                              <div className="meta">{partner} • {c.lastMessageAt ? new Date(c.lastMessageAt).toLocaleString() : "No messages"}</div>
                              <div>{unread ? `${unread} unread` : ""}</div>
                            </a>
                          );
                        })
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="panel">
                    <div className="panel-title" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>Chat</span>
                      <span style={{ display: "flex", gap: 8 }}>
                        <button className="btn" type="button" onClick={async () => {
                          const conv = conversations.find(c => [c.userAId, c.userBId].includes(to));
                          if (!conv) return;
                          const other = conv.userAId === meProfileId ? conv.userBId : conv.userAId;
                          const reason = prompt("Reason for block (optional)") || "";
                          await fetch(`${API_URL}/conversations/${conv.id}/block`, { method: "POST", headers: { "Content-Type": "application/json", "x-user-id": meProfileId }, body: JSON.stringify({ otherUserId: other, reason }) });
                          alert("User blocked. Conversation is now read-only.");
                        }}>Block</button>
                        <button className="btn" type="button" onClick={async () => {
                          const msgId = messages[messages.length - 1]?.id;
                          const reason = prompt("Report reason") || "Other";
                          await fetch(`${API_URL}/reports`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reporterId: meProfileId, reportedUserId: to, reason, messageId: msgId }) });
                          alert("Reported. Our team will review.");
                        }}>Report</button>
                      </span>
                    </div>
                    <div style={{ display: "grid", gap: 8 }}>
                      {messages.map((m) => (
                        <div key={m.id} className="card">
                          <div className="meta">{m.senderId === meProfileId ? "You" : "Partner"} • {new Date(m.createdAt).toLocaleString()}</div>
                          <div>{m.content}</div>
                        </div>
                      ))}
                      {typing?.active && typing?.userId !== meProfileId ? (
                        <div className="meta">Partner is typing…</div>
                      ) : null}
                      <div className="row" style={{ gap: 8 }}>
                        <input className="input" value={input} onChange={onInputChange} placeholder="Type a message" />
                        <button className="btn" type="button" onClick={send} disabled={error === "You cannot message this user." || error === "Messaging is allowed only after mutual match or policy."}>Send</button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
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
