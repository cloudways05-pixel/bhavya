import { Controller, Get, ServiceUnavailableException, Optional } from "@nestjs/common";
import { DataSource } from "typeorm";

@Controller()
export class ReadinessController {
  constructor(@Optional() private readonly dataSource?: DataSource) {}

  @Get("/ready")
  async ready() {
    try {
      if (!this.dataSource) return { status: "ready" };
      await this.dataSource.query("SELECT 1");
      return { status: "ready" };
    } catch (e: any) {
      throw new ServiceUnavailableException({ status: "not_ready", error: e?.message || String(e) });
    }
  }
}
