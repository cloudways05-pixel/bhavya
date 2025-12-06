import { Body, Controller, Post } from "@nestjs/common";
import { ReportsService } from "../services/reports.service";

@Controller("/reports")
export class ReportsController {
  constructor(private readonly reports: ReportsService) {}

  @Post("")
  async submit(@Body() body: { reporterId: string; reportedUserId: string; reason: string; messageId?: string }) {
    const item = await this.reports.submit(body.reporterId, body.reportedUserId, body.reason, body.messageId);
    return { report: item };
  }
}

