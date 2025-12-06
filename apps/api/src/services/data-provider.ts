import { Injectable, Optional } from "@nestjs/common";
import { DataSource, Repository } from "typeorm";
import { PROFILES } from "../data/db";
import { Profile as DomainProfile } from "../domain/types";
import { Profile } from "../entities/Profile";

@Injectable()
export class DataProvider {
  private useDb: boolean;
  private profileRepo?: Repository<Profile>;

  constructor(@Optional() private readonly dataSource?: DataSource) {
    this.useDb = process.env.USE_DB === "true";
    if (this.useDb && this.dataSource && this.dataSource.isInitialized) {
      this.profileRepo = this.dataSource.getRepository(Profile);
    }
  }

  async listProfiles(): Promise<{ items: any[] }> {
    if (this.useDb && this.profileRepo) {
      const items = await this.profileRepo.find({ take: 100 });
      return { items };
    }
    const items = PROFILES.length ? PROFILES : [];
    return { items };
  }

  async createProfile(body: Omit<DomainProfile, "id">): Promise<{ profile: any }> {
    if (this.useDb && this.profileRepo) {
      const id = `p_${Date.now()}`;
      const profile = this.profileRepo.create({ id, ...body } as any);
      const saved = await this.profileRepo.save(profile);
      return { profile: saved };
    }
    const id = `p_${Date.now()}`;
    const profile: DomainProfile = { id, ...body } as any;
    PROFILES.push(profile);
    return { profile };
  }
}
