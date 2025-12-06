import { SubscribeMessage, WebSocketGateway, WebSocketServer, MessageBody, ConnectedSocket } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { MessagesService } from "../services/messages.service";
import { ConversationsService } from "../services/conversations.service";
import { BlocksService } from "../services/blocks.service";
import { ModerationService } from "../services/moderation.service";
import { INTERESTS } from "../data/db";

@WebSocketGateway({ namespace: "/chat", cors: { origin: process.env.CORS_ORIGIN || "*" } })
export class ChatGateway {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly messages: MessagesService, private readonly conversations: ConversationsService, private readonly blocks: BlocksService, private readonly moderation: ModerationService) {}

  handleConnection(client: Socket) {}
  handleDisconnect(client: Socket) {}

  @SubscribeMessage("join")
  async onJoin(@MessageBody() data: { conversationId: string }, @ConnectedSocket() client: Socket) {
    client.join(`conversation:${data.conversationId}`);
    client.emit("joined", { ok: true });
  }

  @SubscribeMessage("message:send")
  async onMessageSend(@MessageBody() data: { senderId: string; receiverId: string; content: string; clientMsgId?: string; conversationId?: string }) {
    const { senderId, receiverId, content } = data;
    if (!senderId || !receiverId || !content?.trim()) return { error: "invalid_payload" };
    const blocked = await this.blocks.isBlocked(senderId, receiverId);
    if (blocked) return { error: "blocked" };
    const match = INTERESTS.find(
      (i) =>
        (i.senderId === senderId && i.receiverId === receiverId && i.status === "accepted") ||
        (i.senderId === receiverId && i.receiverId === senderId && i.status === "accepted")
    );
    const allowOpenDMs = (process.env.ALLOW_OPEN_DMS || "").toLowerCase() === "true";
    if (!match && !allowOpenDMs) return { error: "not_allowed" };
    const rate = this.moderation ? this.moderation.checkRateLimit(senderId) : { ok: true };
    if (!rate.ok) return { error: "rate_limit" };
    const contentCheck = this.moderation ? this.moderation.checkContent(content) : { ok: true };
    if (!contentCheck.ok) return { error: contentCheck.reason };
    const msg = await this.messages.send(senderId, receiverId, content, data.clientMsgId);
    const room = `conversation:${msg.conversationId}`;
    this.server.to(room).emit("message:new", { message: msg });
    const roomInfo = this.server.sockets.adapter.rooms.get(room);
    if (roomInfo && roomInfo.size > 0) {
      await this.messages.updateStatus(msg.id, "delivered");
      this.server.to(room).emit("message:delivered", { messageId: msg.id });
    }
    return { ok: true, messageId: msg.id };
  }

  @SubscribeMessage("typing:start")
  async onTypingStart(@MessageBody() data: { conversationId: string; userId: string }) {
    this.server.to(`conversation:${data.conversationId}`).emit("typing", { userId: data.userId, active: true });
  }

  @SubscribeMessage("typing:stop")
  async onTypingStop(@MessageBody() data: { conversationId: string; userId: string }) {
    this.server.to(`conversation:${data.conversationId}`).emit("typing", { userId: data.userId, active: false });
  }
}
