import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Repositories } from '@varnarc/database';
import type { CreateMobileAppInput, UpdateMobileAppInput } from '@varnarc/validation';
import { REPOS } from '../../database/database.module';

@Injectable()
export class MobileAppsService {
  constructor(@Inject(REPOS) private readonly repos: Repositories) {}

  list(query: {
    cursor?: string;
    limit?: number;
    direction?: 'asc' | 'desc';
    search?: string;
    platform?: 'ANDROID' | 'IOS';
  }) {
    return this.repos.mobileApps.list(query);
  }

  async getById(id: string) {
    const row = await this.repos.mobileApps.findById(id);
    if (!row) {
      throw new NotFoundException({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Mobile app not found.' },
      });
    }
    return row;
  }

  create(input: CreateMobileAppInput, actorId: string) {
    return this.repos.mobileApps.create({
      name: input.name,
      slug: input.slug,
      platform: input.platform,
      packageName: input.packageName,
      storeUrl: input.storeUrl ?? null,
      iconUrl: input.iconUrl ?? null,
      description: input.description ?? null,
      isPublished: input.isPublished,
      sortOrder: input.sortOrder,
      createdBy: actorId,
      updatedBy: actorId,
    });
  }

  async update(id: string, input: UpdateMobileAppInput, actorId: string) {
    await this.getById(id);
    return this.repos.mobileApps.update(id, { ...input, updatedBy: actorId });
  }

  async remove(id: string, actorId: string) {
    await this.getById(id);
    const deleted = await this.repos.mobileApps.softDelete(id, actorId);
    if (!deleted) {
      throw new NotFoundException({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Mobile app not found.' },
      });
    }
    return { deleted: true };
  }
}
