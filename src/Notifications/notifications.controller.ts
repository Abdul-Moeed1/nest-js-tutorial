import { Body, Controller, Get, Post } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get('status')
  getStatus() {
    return this.notificationsService.getStatus();
  }

  @Get()
  findAll() {
    return this.notificationsService.findAll();
  }

  @Post()
  send(@Body() body: { message: string }) {
    return this.notificationsService.send(body);
  }
}
