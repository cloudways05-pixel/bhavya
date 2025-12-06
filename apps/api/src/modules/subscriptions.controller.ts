import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { SUBSCRIPTIONS } from "../data/db";

@Controller("/subscriptions")
export class SubscriptionsController {
  @Get("")
  get(@Query() q: { userId: string }) {
    return { subscription: SUBSCRIPTIONS[q.userId] || null };
  }

  @Post("")
  set(@Body() body: { userId: string; plan: string }) {
    SUBSCRIPTIONS[body.userId] = { plan: body.plan, status: "active" };
    return { subscription: SUBSCRIPTIONS[body.userId] };
  }
}

