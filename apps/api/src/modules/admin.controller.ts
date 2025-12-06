import { Controller, Get } from "@nestjs/common";
import { PROFILES } from "../data/db";
import { PROFILES as SEED } from "../seed/profiles";

@Controller("/admin")
export class AdminController {
  @Get("/profiles")
  profiles() {
    return { items: PROFILES.length ? PROFILES : SEED };
  }
}

