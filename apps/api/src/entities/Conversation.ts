import { Entity, Column, PrimaryColumn, CreateDateColumn } from "typeorm";

@Entity({ name: "conversations" })
export class Conversation {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @Column({ name: "user_a_id", type: "text" })
  userAId!: string;

  @Column({ name: "user_b_id", type: "text" })
  userBId!: string;

  @Column({ name: "status", type: "text", default: "active" })
  status!: "active" | "blocked" | "archived";

  @Column({ name: "unread_count_a", type: "int", default: 0 })
  unreadCountA!: number;

  @Column({ name: "unread_count_b", type: "int", default: 0 })
  unreadCountB!: number;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @Column({ name: "last_message_at", type: "timestamp", nullable: true })
  lastMessageAt!: Date | null;
}

