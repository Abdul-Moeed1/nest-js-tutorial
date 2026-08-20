import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private notifications: Array<{
    id: number;
    message: string;
    channel: string;
    from: string;
  }> = [];

  getStatus() {
    return {
      enabled: process.env.NOTIFICATIONS_ENABLED === 'true',
      from: process.env.NOTIFICATION_FROM || 'noreply@example.com',
      channel: process.env.NOTIFICATION_CHANNEL || 'email',
      webhookUrl: process.env.WEBHOOK_URL || null,
      appName: process.env.APP_NAME || 'nest-js-tutorial',
    };
  }

  findAll() {
    return {
      appName: process.env.APP_NAME || 'nest-js-tutorial',
      data: this.notifications,
    };
  }

  send(body: { message: string }) {
    const enabled = process.env.NOTIFICATIONS_ENABLED === 'true';

    if (!enabled) {
      return {
        success: false,
        reason: 'Notifications are disabled. Set NOTIFICATIONS_ENABLED=true',
      };
    }

    const notification = {
      id: this.notifications.length + 1,
      message: body.message,
      channel: process.env.NOTIFICATION_CHANNEL || 'email',
      from: process.env.NOTIFICATION_FROM || 'noreply@example.com',
    };

    this.notifications.push(notification);

    return {
      success: true,
      webhookUrl: process.env.WEBHOOK_URL || null,
      data: notification,
    };
  }
}
