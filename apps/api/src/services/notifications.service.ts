import { Injectable } from "@nestjs/common";

@Injectable()
export class NotificationsService {
  enqueueOfflineNotification(messageId: string, receiverId: string) {
    // Placeholder: integrate with push/email/SMS providers later
    // For now, no-op or log via console
    console.log("notify_offline", { messageId, receiverId });
  }
}

