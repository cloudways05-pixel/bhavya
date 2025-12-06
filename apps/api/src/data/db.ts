import { Profile } from "../domain/types";

export type User = {
  id: string;
  email?: string;
  phone?: string;
  role: "user" | "admin";
  passwordHash?: string;
};

export type Photo = {
  id: string;
  profileId: string;
  url: string;
  visibility: "public" | "contacts_only";
};

export const USERS: User[] = [];
export const PROFILES: Profile[] = [];
export const PHOTOS: Photo[] = [];
export const INTERESTS: { id: string; senderId: string; receiverId: string; status: "sent" | "accepted" | "declined" }[] = [];
export const MESSAGES: { id: string; conversationId?: string; threadId: string; senderId: string; receiverId: string; content: string; status?: string; createdAt: number }[] = [];
export const SHORTLISTS: Record<string, string[]> = {};
export const SUBSCRIPTIONS: Record<string, { plan: string; status: string }> = {};
export const CONVERSATIONS: { id: string; userAId: string; userBId: string; status: string; unreadCountA: number; unreadCountB: number; lastMessageAt: Date | null }[] = [];

export const OTP_STORE: Record<string, { code: string; expiresAt: number }> = {};

export type EventRecord = {
  type: string;
  profileId?: string;
  userId?: string;
  targetId?: string;
  meta?: Record<string, any>;
  ts: number;
};

export const EVENTS: EventRecord[] = [];

