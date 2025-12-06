import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { SHORTLISTS } from "../data/db";

@Controller("/shortlists")
export class ShortlistsController {
  @Get("")
  list(@Query() q: { userId: string }) {
    const items = SHORTLISTS[q.userId] || [];
    return { items };
  }

  @Post("")
  add(@Body() body: { userId: string; profileId: string }) {
    SHORTLISTS[body.userId] = SHORTLISTS[body.userId] || [];
    if (!SHORTLISTS[body.userId].includes(body.profileId)) SHORTLISTS[body.userId].push(body.profileId);
    return { items: SHORTLISTS[body.userId] };
  }
}

