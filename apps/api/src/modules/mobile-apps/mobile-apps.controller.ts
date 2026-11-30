import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PERMISSIONS } from '@varnarc/auth';
import {
  createMobileAppSchema,
  cursorPaginationQuerySchema,
  mobilePlatformSchema,
  updateMobileAppSchema,
  type CreateMobileAppInput,
  type CursorPaginationQuery,
  type UpdateMobileAppInput,
} from '@varnarc/validation';
import type { CurrentUser } from '@varnarc/types';
import { RequirePermissions } from '../../auth/decorators/permissions.decorator';
import { CurrentUserDecorator } from '../../auth/decorators/current-user.decorator';
import { ZodValidationPipe } from '../../common/zod-validation.pipe';
import { ok, okCursor } from '../../common/utils/response';
import { MobileAppsService } from './mobile-apps.service';

const listSchema = cursorPaginationQuerySchema.extend({
  platform: mobilePlatformSchema.optional(),
});

@ApiTags('mobile-apps')
@Controller('mobile-apps')
export class MobileAppsController {
  constructor(private readonly service: MobileAppsService) {}

  @Get()
  @RequirePermissions(PERMISSIONS.MOBILE_APP_VIEW)
  async list(
    @Query(new ZodValidationPipe(listSchema))
    query: CursorPaginationQuery & { platform?: 'ANDROID' | 'IOS' },
  ) {
    return okCursor(await this.service.list(query));
  }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.MOBILE_APP_VIEW)
  async byId(@Param('id', ParseUUIDPipe) id: string) {
    return ok(await this.service.getById(id));
  }

  @Post()
  @RequirePermissions(PERMISSIONS.MOBILE_APP_MANAGE)
  async create(
    @CurrentUserDecorator() user: CurrentUser,
    @Body(new ZodValidationPipe(createMobileAppSchema)) body: CreateMobileAppInput,
  ) {
    return ok(await this.service.create(body, user.id));
  }

  @Put(':id')
  @RequirePermissions(PERMISSIONS.MOBILE_APP_MANAGE)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUserDecorator() user: CurrentUser,
    @Body(new ZodValidationPipe(updateMobileAppSchema)) body: UpdateMobileAppInput,
  ) {
    return ok(await this.service.update(id, body, user.id));
  }

  @Delete(':id')
  @RequirePermissions(PERMISSIONS.MOBILE_APP_MANAGE)
  async remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUserDecorator() user: CurrentUser) {
    return ok(await this.service.remove(id, user.id));
  }
}
