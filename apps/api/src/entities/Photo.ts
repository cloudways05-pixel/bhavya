import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { Profile } from "./Profile";

@Entity({ name: "photos" })
export class Photo {
  @PrimaryColumn({ type: "text" })
  id!: string;

  @ManyToOne(() => Profile)
  @JoinColumn({ name: "profile_id" })
  profile!: Profile;

  @Column({ type: "text" })
  url!: string;

  @Column({ type: "text" })
  visibility!: "public" | "contacts_only";
}

