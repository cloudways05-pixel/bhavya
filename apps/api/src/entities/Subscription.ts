import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";

@Entity({ name: "subscriptions" })
export class Subscription {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ type: "text" })
  plan!: string;

  @Column({ type: "text" })
  status!: string;

  @Column({ name: "current_period_end", type: "timestamp", nullable: true })
  currentPeriodEnd?: Date;
}

