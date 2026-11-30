import { Module } from '@nestjs/common';
import { MobileAppsController } from './mobile-apps.controller';
import { MobileAppsService } from './mobile-apps.service';

@Module({
  controllers: [MobileAppsController],
  providers: [MobileAppsService],
})
export class MobileAppsModule {}
