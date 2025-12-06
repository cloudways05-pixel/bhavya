import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./modules/app.module";
import cors from "cors";
import type { Request, Response, NextFunction } from "express";
import { rateLimit } from "./middleware/rate-limit";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: true });
  const originPatterns = [/^http:\/\/localhost:\d+$/,/^https?:\/\/localhost(:\d+)?$/];
  const extraOrigins = String(process.env.CORS_ORIGIN || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin) return cb(null, true);
        if (originPatterns.some((r) => r.test(origin)) || extraOrigins.includes(origin)) return cb(null, true);
        cb(null, false);
      },
      credentials: true,
      methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "x-user-id"],
      optionsSuccessStatus: 204,
    })
  );
  app.use((req: Request, _res: Response, next: NextFunction) => {
    // eslint-disable-next-line no-console
    console.log(`${req.method} ${req.url}`);
    next();
  });
  app.use(rateLimit(240));
  const start = async (port: number): Promise<void> => {
    try {
      await app.listen(port);
      // eslint-disable-next-line no-console
      console.log(`API listening on http://localhost:${port}`);
    } catch (e: any) {
      if (e?.code === "EADDRINUSE") {
        const next = port + 1;
        // eslint-disable-next-line no-console
        console.log(`Port ${port} in use, trying ${next}...`);
        await start(next);
      } else {
        throw e;
      }
    }
  };
  const PORT = Number(process.env.PORT || 4000);
  await start(PORT);
}

bootstrap();

