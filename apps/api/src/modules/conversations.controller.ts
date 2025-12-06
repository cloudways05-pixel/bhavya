import { Controller, Get, Param, Post, Headers, Body } from "@nestjs/common";
import { ConversationsService } from "../services/conversations.service";
import { BlocksService } from "../services/blocks.service";
import { EventsService } from "../services/events.service";

@Controller("/conversations")
export class ConversationsController {
  constructor(private readonly conversations: ConversationsService, private readonly blocks: BlocksService, private readonly events: EventsService) {}

  @Get("")
  async inbox(@Headers("x-user-id") userId: string) {
    const items = await this.conversations.listInbox(userId);
    return { items };
  }

  @Post(":id/block")
  async block(@Param("id") id: string, @Headers("x-user-id") userId: string, @Body() body: { reason?: string; otherUserId: string }) {
    await this.blocks.block(userId, body.otherUserId, body.reason);
    this.events.emit("conversation.blocked", { conversationId: id, blockerId: userId, blockedId: body.otherUserId });
    return { ok: true };
  }
}
