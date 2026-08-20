import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JobsModule } from './Jobs/jobs.module';
import { ProductsModule } from './Products/products.module';
import { NotificationsModule } from './Notifications/notifications.module';

@Module({
  imports: [JobsModule, ProductsModule, NotificationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

