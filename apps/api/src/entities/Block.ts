import { Entity, Column, PrimaryColumn, CreateDateColumn } from "typeorm";

@Entity({ name: "blocks" })
export class Block {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @Column({ name: "blocker_id", type: "text" })
  blockerId!: string;

  @Column({ name: "blocked_id", type: "text" })
  blockedId!: string;

  @Column({ name: "reason", type: "text", nullable: true })
  reason!: string | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}

