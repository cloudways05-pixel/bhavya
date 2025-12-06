import { Body, Controller, Get, Post } from "@nestjs/common";
import { PROFILES as SEED } from "../seed/profiles";
import { DataProvider } from "../services/data-provider";
import { Profile } from "../domain/types";

@Controller("/profiles")
export class ProfilesController {
  constructor(private readonly data: DataProvider) {}

  @Get("")
  async list() {
    const { items } = await this.data.listProfiles();
    const out = items.length ? items : SEED;
    return { items: out };
  }

  @Post("")
  async create(@Body() body: Omit<Profile, "id">) {
    return this.data.createProfile(body);
  }
}

