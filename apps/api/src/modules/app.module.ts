import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../entities/User";
import { Profile } from "../entities/Profile";
import { Preference } from "../entities/Preference";
import { Photo } from "../entities/Photo";
import { Interest } from "../entities/Interest";
import { Message } from "../entities/Message";
import { Conversation } from "../entities/Conversation";
import { Block } from "../entities/Block";
import { Report } from "../entities/Report";
import { Subscription } from "../entities/Subscription";
import { AppController } from "./app.controller";
import { ProfilesController } from "./profiles.controller";
import { AuthController } from "./auth.controller";
import { PhotosController } from "./photos.controller";
import { SearchController } from "./search.controller";
import { RecommendationsController } from "./recommendations.controller";
import { InterestsController } from "./interests.controller";
import { MessagesController } from "./messages.controller";
import { ConversationsController } from "./conversations.controller";
import { ShortlistsController } from "./shortlists.controller";
import { SubscriptionsController } from "./subscriptions.controller";
import { AdminController } from "./admin.controller";
import { CallsController } from "./calls.controller";
import { VerificationController } from "./verification.controller";
import { ReadinessController } from "./readiness.controller";
import { ReportsController } from "./reports.controller";
import { DataProvider } from "../services/data-provider";
import { ConversationsService } from "../services/conversations.service";
import { MessagesService } from "../services/messages.service";
import { BlocksService } from "../services/blocks.service";
import { ReportsService } from "../services/reports.service";
import { EventsService } from "../services/events.service";
import { MessagingGuard } from "../guards/messaging.guard";
import { ChatGateway } from "../gateways/chat.gateway";
import { ModerationService } from "../services/moderation.service";
import { NotificationsService } from "../services/notifications.service";

const dbImports = process.env.USE_DB === "true"
  ? [
      TypeOrmModule.forRootAsync({
        useFactory: () => ({
          type: "postgres",
          url: process.env.DATABASE_URL,
          host: process.env.DATABASE_URL ? undefined : process.env.DB_HOST || "localhost",
          port: process.env.DATABASE_URL ? undefined : Number(process.env.DB_PORT || 5432),
          username: process.env.DATABASE_URL ? undefined : process.env.DB_USER || "postgres",
          password: process.env.DATABASE_URL ? undefined : process.env.DB_PASSWORD || "postgres",
          database: process.env.DATABASE_URL ? undefined : process.env.DB_NAME || "vibecodding",
          entities: [User, Profile, Preference, Photo, Interest, Message, Subscription, Conversation, Block, Report],
          synchronize: false,
          retryAttempts: 10,
          retryDelay: 3000,
          ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : undefined,
          extra: process.env.DATABASE_URL
            ? { ssl: { rejectUnauthorized: false } }
            : undefined,
        }),
      }),
    ]
  : [];

@Module({
  imports: [...dbImports],
  controllers: [
    AppController,
    AuthController,
    ProfilesController,
    PhotosController,
    SearchController,
    RecommendationsController,
    InterestsController,
    MessagesController,
    ConversationsController,
    ShortlistsController,
    SubscriptionsController,
    AdminController,
    CallsController,
    VerificationController,
    ReadinessController,
    ReportsController,
  ],
  providers: [DataProvider, ConversationsService, MessagesService, BlocksService, ReportsService, EventsService, MessagingGuard, ChatGateway, ModerationService, NotificationsService],
})
export class AppModule {}

