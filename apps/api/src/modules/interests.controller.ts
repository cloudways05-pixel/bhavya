import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { INTERESTS } from "../data/db";

@Controller("/interests")
export class InterestsController {
  @Get("")
  list(@Query() q: { profileId?: string }) {
    const items = INTERESTS.filter((i) => (q.profileId ? i.senderId === q.profileId || i.receiverId === q.profileId : true));
    return { items };
  }

  @Post("")
  send(@Body() body: { senderId: string; receiverId: string }) {
    const id = `in_${Date.now()}`;
    const interest = { id, senderId: body.senderId, receiverId: body.receiverId, status: "sent" as const };
    INTERESTS.push(interest);
    return { interest };
  }

  @Post("/respond")
  respond(@Body() body: { id: string; status: "accepted" | "declined" }) {
    const interest = INTERESTS.find((i) => i.id === body.id);
    if (!interest) return { error: "not_found" };
    interest.status = body.status;
    return { interest };
  }
}

