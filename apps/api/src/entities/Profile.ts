import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";

@Entity({ name: "profiles" })
export class Profile {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ name: "display_name", type: "text", nullable: true })
  displayName?: string;

  @Column({ type: "int", nullable: true })
  age?: number;

  @Column({ name: "height_cm", type: "int", nullable: true })
  heightCm?: number;

  @Column({ type: "text", nullable: true })
  religion?: string;

  @Column({ type: "text", nullable: true })
  community?: string;

  @Column({ type: "text", nullable: true })
  caste?: string;

  @Column({ type: "text", nullable: true })
  location?: string;

  @Column({ type: "text", nullable: true })
  education?: string;

  @Column({ type: "text", nullable: true })
  profession?: string;

  @Column({ name: "income_annual", type: "int", nullable: true })
  incomeAnnual?: number;
}

