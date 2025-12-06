import { Injectable, Optional } from "@nestjs/common";
import { DataSource } from "typeorm";
import { Message } from "../entities/Message";
import { ConversationsService } from "./conversations.service";
import { NotificationsService } from "./notifications.service";
import { EventsService } from "./events.service";
import { MESSAGES } from "../data/db";

@Injectable()
export class MessagesService {
  private useDb: boolean;
  constructor(private readonly conversations: ConversationsService, private readonly notifications: NotificationsService, private readonly events: EventsService, @Optional() private readonly dataSource?: DataSource) {
    this.useDb = process.env.USE_DB === "true";
  }

  private repo() {
    return this.dataSource!.getRepository(Message);
  }

  async send(senderId: string, receiverId: string, content: string, clientMsgId?: string) {
    const convo = await this.conversations.createOrGet(senderId, receiverId);
    const id = clientMsgId?.trim() ? clientMsgId.trim() : `m_${Date.now()}`;
    if (!this.useDb || !this.dataSource) {
      if (clientMsgId) {
        const existing = MESSAGES.find((m) => m.id === clientMsgId) as any;
        if (existing) return existing;
      }
      const msg: any = { id, conversationId: convo.id, threadId: [senderId, receiverId].sort().join("_"), senderId, receiverId, content, status: "sent", createdAt: Date.now() };
      MESSAGES.push(msg);
      await this.conversations.updateLastMessage(convo.id, new Date());
      await this.conversations.incrementUnread(convo.id, receiverId);
      this.events.emit("message.sent", { messageId: id, conversationId: convo.id, senderId, receiverId });
      this.notifications.enqueueOfflineNotification(id, receiverId);
      return msg;
    }
    if (clientMsgId) {
      const existing = await this.repo().findOne({ where: { id: clientMsgId } });
      if (existing) return existing;
    }
    const msg = this.repo().create({ id, conversationId: convo.id, threadId: [senderId, receiverId].sort().join("_"), senderId, receiverId, content, status: "sent" });
    await this.repo().save(msg);
    await this.conversations.updateLastMessage(convo.id, new Date());
    await this.conversations.incrementUnread(convo.id, receiverId);
    this.events.emit("message.sent", { messageId: id, conversationId: convo.id, senderId, receiverId });
    this.notifications.enqueueOfflineNotification(id, receiverId);
    return msg;
  }

  async list(conversationId: string, limit = 50, offset = 0) {
    if (!this.useDb || !this.dataSource) {
      const items = MESSAGES.filter((m: any) => m.threadId.includes(conversationId) || m.conversationId === conversationId)
        .sort((a, b) => a.createdAt - b.createdAt)
        .slice(offset, offset + limit);
      return items as any[];
    }
    const qb = this.repo()
      .createQueryBuilder("m")
      .where("m.conversation_id = :conversationId", { conversationId })
      .orderBy("m.created_at", "ASC")
      .limit(limit)
      .offset(offset);
    return qb.getMany();
  }

  async updateStatus(id: string, status: Message["status"]) {
    if (!this.useDb || !this.dataSource) {
      const m = MESSAGES.find((x) => x.id === id) as any;
      if (m) m.status = status;
      this.events.emit(status === "delivered" ? "message.delivered" : "message.seen", { messageId: id });
      return;
    }
    await this.repo().update({ id }, { status });
    this.events.emit(status === "delivered" ? "message.delivered" : "message.seen", { messageId: id });
  }
}
