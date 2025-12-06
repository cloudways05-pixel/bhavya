import { Entity, Column, PrimaryColumn, CreateDateColumn } from "typeorm";

@Entity({ name: "users" })
export class User {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @Column({ type: "text", unique: true, nullable: true })
  email?: string;

  @Column({ type: "text", unique: true, nullable: true })
  phone?: string;

  @Column({ type: "text", default: "user" })
  role!: string;

  @Column({ type: "text", nullable: true })
  passwordHash?: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}

