import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { BlocksService } from "../services/blocks.service";
import { INTERESTS } from "../data/db";

@Injectable()
export class MessagingGuard implements CanActivate {
  constructor(private readonly blocks: BlocksService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const body = req.body || {};
    const senderId: string = body.senderId;
    const receiverId: string = body.receiverId;
    if (!senderId || !receiverId) return false;

    const blocked = await this.blocks.isBlocked(senderId, receiverId);
    if (blocked) return false;

    const match = INTERESTS.find(
      (i) =>
        (i.senderId === senderId && i.receiverId === receiverId && i.status === "accepted") ||
        (i.senderId === receiverId && i.receiverId === senderId && i.status === "accepted")
    );
    if (match) return true;

    const allowOpenDMs = (process.env.ALLOW_OPEN_DMS || "").toLowerCase() === "true";
    if (allowOpenDMs) return true;

    const requireVerification = (process.env.MESSAGING_REQUIRE_VERIFICATION || "").toLowerCase() === "true";
    if (requireVerification) {
      const verifiedCsv = (process.env.VERIFIED_IDS_CSV || "").trim();
      const verifiedSet = new Set(verifiedCsv ? verifiedCsv.split(",").map((s) => s.trim()) : []);
      if (!(verifiedSet.has(senderId) && verifiedSet.has(receiverId))) return false;
    }

    return false;
  }
}
