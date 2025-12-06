import { Entity, Column, PrimaryColumn, CreateDateColumn } from "typeorm";

@Entity({ name: "reports" })
export class Report {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @Column({ name: "reporter_id", type: "text" })
  reporterId!: string;

  @Column({ name: "reported_user_id", type: "text" })
  reportedUserId!: string;

  @Column({ name: "message_id", type: "text", nullable: true })
  messageId!: string | null;

  @Column({ name: "reason", type: "text" })
  reason!: string;

  @Column({ name: "status", type: "text", default: "open" })
  status!: "open" | "under_review" | "resolved";

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}

