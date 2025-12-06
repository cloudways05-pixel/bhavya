import { Body, Controller, Get, Post, Query } from "@nestjs/common";

const VERIFICATIONS: Record<string, { status: "pending" | "approved" | "rejected"; docType?: string }> = {};

@Controller("/verification")
export class VerificationController {
  @Post("/request")
  request(@Body() body: { userId: string; docType: string }) {
    VERIFICATIONS[body.userId] = { status: "pending", docType: body.docType };
    return { status: "pending" };
  }

  @Get("/status")
  status(@Query() q: { userId: string }) {
    return { status: VERIFICATIONS[q.userId]?.status || "none" };
  }
}

