import { Request, Response, NextFunction } from "express";

const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(maxPerMinute = 120) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip || "unknown";
    const now = Date.now();
    const bucket = buckets.get(key) || { count: 0, resetAt: now + 60_000 };
    if (now > bucket.resetAt) {
      bucket.count = 0;
      bucket.resetAt = now + 60_000;
    }
    bucket.count++;
    buckets.set(key, bucket);
    if (bucket.count > maxPerMinute) {
      res.status(429).json({ error: "rate_limited" });
      return;
    }
    next();
  };
}

