import { Module } from '@nestjs/common';
import { EciAffidavitsController } from './eci-affidavits.controller';
import { EciAffidavitsService } from './eci-affidavits.service';

@Module({
  controllers: [EciAffidavitsController],
  providers: [EciAffidavitsService],
})
export class EciAffidavitsModule {}
