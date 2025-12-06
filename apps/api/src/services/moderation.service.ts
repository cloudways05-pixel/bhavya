import { Injectable } from "@nestjs/common";

@Injectable()
export class ModerationService {
  private buckets = new Map<string, number[]>();
  private windowMs = 60 * 60 * 1000;
  private maxPerWindow = Number(process.env.RATE_LIMIT_MESSAGES_PER_HOUR || 30);

  checkRateLimit(userId: string) {
    const now = Date.now();
    const arr = this.buckets.get(userId) || [];
    const filtered = arr.filter((t) => now - t < this.windowMs);
    if (filtered.length >= this.maxPerWindow) return { ok: false, reason: "rate_limit" };
    filtered.push(now);
    this.buckets.set(userId, filtered);
    return { ok: true };
  }

  checkContent(text: string) {
    const phoneRegex = /\+?\d[\d\s\-]{7,}\d/;
    const emailRegex = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
    const profanity = /(damn|shit|fuck)/i;
    if (emailRegex.test(text) || phoneRegex.test(text)) return { ok: false, reason: "pii" };
    if (profanity.test(text)) return { ok: false, reason: "profanity" };
    return { ok: true };
  }
}

