import { Injectable, Optional } from "@nestjs/common";
import { DataSource } from "typeorm";
import { Report } from "../entities/Report";
import { EventsService } from "./events.service";
import { EVENTS } from "../data/db";

@Injectable()
export class ReportsService {
  private useDb: boolean;
  constructor(private readonly events: EventsService, @Optional() private readonly dataSource?: DataSource) {
    this.useDb = process.env.USE_DB === "true";
  }

  private repo() {
    return this.dataSource!.getRepository(Report);
  }

  async submit(reporterId: string, reportedUserId: string, reason: string, messageId?: string) {
    const id = `r_${Date.now()}`;
    if (!this.useDb || !this.dataSource) {
      this.events.emit("message.reported", { reportId: id, reporterId, reportedUserId, messageId: messageId || null });
      return { id, reporterId, reportedUserId, reason, status: "open", messageId: messageId || null } as any;
    }
    const entity = this.repo().create({ id, reporterId, reportedUserId, reason, status: "open", messageId: messageId || null });
    await this.repo().save(entity);
    this.events.emit("message.reported", { reportId: id, reporterId, reportedUserId, messageId: messageId || null });
    return entity;
  }
}
