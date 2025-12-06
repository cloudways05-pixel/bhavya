import { Body, Controller, Get, Post, Query, Param, UseGuards } from "@nestjs/common";
import { MessagesService } from "../services/messages.service";
import { ConversationsService } from "../services/conversations.service";
import { MessagingGuard } from "../guards/messaging.guard";
import { ModerationService } from "../services/moderation.service";

@Controller("/messages")
export class MessagesController {
  constructor(private readonly messages: MessagesService, private readonly conversations: ConversationsService, private readonly moderation: ModerationService) {}

  @Get("")
  async list(@Query() q: { conversationId?: string; limit?: number; offset?: number }) {
    if (!q.conversationId) return { items: [] };
    const items = await this.messages.list(q.conversationId, Number(q.limit || 50), Number(q.offset || 0));
    return { items };
  }

  @Get("/conversations/:id/messages")
  async listByConversation(@Param("id") id: string, @Query() q: { limit?: number; offset?: number }) {
    const items = await this.messages.list(id, Number(q.limit || 50), Number(q.offset || 0));
    return { items };
  }

  @UseGuards(MessagingGuard)
  @Post("")
  async send(@Body() body: { senderId: string; receiverId: string; content: string; clientMsgId?: string }) {
    const rate = this.moderation?.checkRateLimit(body.senderId) || { ok: true };
    if (!rate.ok) return { error: "rate_limit" };
    const contentCheck = this.moderation?.checkContent(body.content) || { ok: true };
    if (!contentCheck.ok) return { error: contentCheck.reason };
    const msg = await this.messages.send(body.senderId, body.receiverId, body.content, body.clientMsgId);
    return { message: msg };
  }

  @Post(":id/receipt")
  async receipt(@Param("id") id: string, @Body() body: { status: "delivered" | "seen"; viewerId: string; conversationId: string }) {
    await this.messages.updateStatus(id, body.status);
    if (body.status === "seen") {
      await this.conversations.resetUnread(body.conversationId, body.viewerId);
    }
    return { ok: true };
  }
}

