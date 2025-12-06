import { Body, Controller, Post } from "@nestjs/common";

@Controller("/calls")
export class CallsController {
  @Post("/invite")
  invite(@Body() body: { callerId: string; calleeId: string }) {
    return {
      invited: true,
      session: { id: `call_${Date.now()}`, callerId: body.callerId, calleeId: body.calleeId, token: "ephemeral-dev" },
    };
  }
}

