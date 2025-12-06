import { Entity, Column, PrimaryColumn, OneToOne, JoinColumn } from "typeorm";
import { User } from "./User";

@Entity({ name: "preferences" })
export class Preference {
  @PrimaryColumn({ name: "user_id", type: "text" })
  userId!: string;

  @OneToOne(() => User)
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ name: "min_age", type: "int", nullable: true })
  minAge?: number;

  @Column({ name: "max_age", type: "int", nullable: true })
  maxAge?: number;

  @Column({ name: "religions", type: "text", nullable: true })
  religions?: string;

  @Column({ name: "communities", type: "text", nullable: true })
  communities?: string;

  @Column({ name: "castes", type: "text", nullable: true })
  castes?: string;

  @Column({ name: "locations", type: "text", nullable: true })
  locations?: string;

  @Column({ name: "education", type: "text", nullable: true })
  education?: string;

  @Column({ name: "professions", type: "text", nullable: true })
  professions?: string;
}

