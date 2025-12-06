import { Injectable, ForbiddenException, Optional } from "@nestjs/common";
import { DataSource } from "typeorm";
import { Block } from "../entities/Block";

@Injectable()
export class BlocksService {
  private useDb: boolean;
  constructor(@Optional() private readonly dataSource?: DataSource) {
    this.useDb = process.env.USE_DB === "true";
  }

  private repo() {
    return this.dataSource!.getRepository(Block);
  }

  async isBlocked(a: string, b: string) {
    if (!this.useDb || !this.dataSource) return false;
    const block = await this.repo().findOne({ where: [{ blockerId: a, blockedId: b }, { blockerId: b, blockedId: a }] });
    return !!block;
  }

  async block(blockerId: string, blockedId: string, reason?: string) {
    const id = `bl_${Date.now()}`;
    if (!this.useDb || !this.dataSource) return { id, blockerId, blockedId, reason: reason || null } as any;
    const entity = this.repo().create({ id, blockerId, blockedId, reason: reason || null });
    await this.repo().save(entity);
    return entity;
  }
}
