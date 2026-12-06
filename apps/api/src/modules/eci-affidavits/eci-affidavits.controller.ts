import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PERMISSIONS } from '@varnarc/auth';
import { affidavitCandidateQuerySchema, type AffidavitCandidateQuery } from '@varnarc/validation';
import { RequirePermissions } from '../../auth/decorators/permissions.decorator';
import { ZodValidationPipe } from '../../common/zod-validation.pipe';
import { ok } from '../../common/utils/response';
import { EciAffidavitsService } from './eci-affidavits.service';

@ApiTags('eci-affidavits')
@Controller('eci-affidavits')
@RequirePermissions(PERMISSIONS.PAGE_VIEW)
export class EciAffidavitsController {
  constructor(private readonly service: EciAffidavitsService) {}

  @Get('summary')
  async summary() {
    return ok(await this.service.summary());
  }

  @Get('filters')
  async filters() {
    return ok(await this.service.filters());
  }

  @Get('candidates')
  async candidates(
    @Query(new ZodValidationPipe(affidavitCandidateQuerySchema)) query: AffidavitCandidateQuery,
  ) {
    const page = await this.service.list(query);
    return ok(page.items, {
      page: query.page,
      limit: query.limit,
      total: page.total,
    });
  }
}
