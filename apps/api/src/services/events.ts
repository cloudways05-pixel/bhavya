import { EVENTS, EventRecord } from "../data/db";

export const EventType = {
  ViewProfile: "view_profile",
  Shortlist: "shortlist",
  SendInterest: "send_interest",
  MessageSend: "message_send",
  MessageReply: "message_reply",
} as const;

export function logEvent(e: Omit<EventRecord, "ts">) {
  const rec: EventRecord = { ...e, ts: Date.now() };
  EVENTS.push(rec);
}
