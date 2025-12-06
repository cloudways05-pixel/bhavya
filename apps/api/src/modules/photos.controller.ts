import { Body, Controller, Post } from "@nestjs/common";
import { PHOTOS } from "../data/db";

@Controller("/photos")
export class PhotosController {
  @Post("")
  create(
    @Body()
    body: { profileId: string; url: string; visibility: "public" | "contacts_only" }
  ) {
    const id = `ph_${Date.now()}`;
    const photo = { id, ...body };
    PHOTOS.push(photo);
    return { photo };
  }
}

