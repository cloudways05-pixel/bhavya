import { Injectable, Optional } from "@nestjs/common";
import { DataSource } from "typeorm";
import { Conversation } from "../entities/Conversation";
import { Message } from "../entities/Message";
import { EventsService } from "./events.service";
import { CONVERSATIONS } from "../data/db";

@Injectable()
export class ConversationsService {
  private useDb: boolean;
  constructor(private readonly events: EventsService, @Optional() private readonly dataSource?: DataSource) {
    this.useDb = process.env.USE_DB === "true";
  }

  private repo() {
    return this.dataSource!.getRepository(Conversation);
  }

  async createOrGet(userAId: string, userBId: string) {
    const [a, b] = [userAId, userBId].sort();
    if (!this.useDb || !this.dataSource) {
      let convo = CONVERSATIONS.find((c) => c.userAId === a && c.userBId === b);
      if (!convo) {
        convo = { id: `c_${Date.now()}`, userAId: a, userBId: b, status: "active", unreadCountA: 0, unreadCountB: 0, lastMessageAt: null } as any;
        CONVERSATIONS.push(convo as any);
        this.events.emit("conversation_created", { conversationId: (convo as any).id, a, b });
      }
      return convo as any;
    }
    let convo = await this.repo().findOne({ where: { userAId: a, userBId: b } });
    if (!convo) {
      convo = this.repo().create({ id: `c_${Date.now()}`, userAId: a, userBId: b, status: "active", unreadCountA: 0, unreadCountB: 0, lastMessageAt: null });
      await this.repo().save(convo);
      this.events.emit("conversation_created", { conversationId: convo.id, a, b });
    }
    return convo;
  }

  async listInbox(userId: string, limit = 50, offset = 0) {
    if (!this.useDb || !this.dataSource) {
      const items = CONVERSATIONS.filter((c) => c.userAId === userId || c.userBId === userId)
        .sort((x, y) => (y.lastMessageAt?.getTime?.() || 0) - (x.lastMessageAt?.getTime?.() || 0))
        .slice(offset, offset + limit);
      return items as any[];
    }
    const qb = this.repo()
      .createQueryBuilder("c")
      .where("c.user_a_id = :userId OR c.user_b_id = :userId", { userId })
      .orderBy("c.last_message_at", "DESC", "NULLS LAST")
      .limit(limit)
      .offset(offset);
    const items = await qb.getMany();
    return items;
  }

  async updateLastMessage(conversationId: string, at: Date) {
    if (!this.useDb || !this.dataSource) {
      const c = CONVERSATIONS.find((x) => x.id === conversationId);
      if (c) (c as any).lastMessageAt = at;
      this.events.emit("message.sent", { conversationId });
      return;
    }
    await this.repo().update({ id: conversationId }, { lastMessageAt: at });
    this.events.emit("message.sent", { conversationId });
  }

  async incrementUnread(conversationId: string, receiverId: string) {
    if (!this.useDb || !this.dataSource) {
      const c = CONVERSATIONS.find((x) => x.id === conversationId) as any;
      if (!c) return;
      const field = c.userAId === receiverId ? "unreadCountA" : "unreadCountB";
      c[field] = (c[field] || 0) + 1;
      return;
    }
    const convo = await this.repo().findOne({ where: { id: conversationId } });
    if (!convo) return;
    const field = convo.userAId === receiverId ? "unreadCountA" : "unreadCountB";
    await this.repo().update({ id: conversationId }, { [field]: (convo as any)[field] + 1 });
  }

  async resetUnread(conversationId: string, viewerId: string) {
    if (!this.useDb || !this.dataSource) {
      const c = CONVERSATIONS.find((x) => x.id === conversationId) as any;
      if (!c) return;
      const field = c.userAId === viewerId ? "unreadCountA" : "unreadCountB";
      c[field] = 0;
      return;
    }
    const convo = await this.repo().findOne({ where: { id: conversationId } });
    if (!convo) return;
    const field = convo.userAId === viewerId ? "unreadCountA" : "unreadCountB";
    await this.repo().update({ id: conversationId }, { [field]: 0 });
  }
}
