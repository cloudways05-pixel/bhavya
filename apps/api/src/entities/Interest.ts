import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, CreateDateColumn } from "typeorm";
import { Profile } from "./Profile";

@Entity({ name: "interests" })
export class Interest {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @ManyToOne(() => Profile)
  @JoinColumn({ name: "sender_id" })
  sender!: Profile;

  @ManyToOne(() => Profile)
  @JoinColumn({ name: "receiver_id" })
  receiver!: Profile;

  @Column({ type: "text" })
  status!: "sent" | "accepted" | "declined";

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}

