import { Entity, Column, PrimaryColumn, CreateDateColumn } from "typeorm";

@Entity({ name: "messages" })
export class Message {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @Column({ name: "conversation_id", type: "text", nullable: true })
  conversationId!: string | null;

  @Column({ name: "thread_id", type: "text" })
  threadId!: string;

  @Column({ name: "sender_id", type: "text" })
  senderId!: string;

  @Column({ name: "receiver_id", type: "text" })
  receiverId!: string;

  @Column({ type: "text" })
  content!: string;

  @Column({ type: "text", default: "sent" })
  status!: "queued" | "sent" | "delivered" | "seen";

  @Column({ type: "jsonb", nullable: true })
  meta?: Record<string, any> | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
