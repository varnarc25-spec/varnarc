import type { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository, listActiveWithCursor, softDeleteById } from '../base.repository';
import type { CursorPageParams } from '../../pagination';

export class MobileAppRepository extends BaseRepository {
  constructor(db: PrismaClient) {
    super(db);
  }

  findById(id: string) {
    return this.db.mobileApp.findFirst({ where: { id, deletedAt: null } });
  }

  list(params: CursorPageParams & { platform?: 'ANDROID' | 'IOS'; search?: string } = {}) {
    return listActiveWithCursor(this.db.mobileApp, {
      ...params,
      where: {
        ...(params.platform ? { platform: params.platform } : {}),
        ...(params.search
          ? {
              OR: [
                { name: { contains: params.search, mode: 'insensitive' } },
                { slug: { contains: params.search, mode: 'insensitive' } },
                { packageName: { contains: params.search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
    });
  }

  create(data: Prisma.MobileAppCreateInput) {
    return this.db.mobileApp.create({ data });
  }

  update(id: string, data: Prisma.MobileAppUpdateInput) {
    return this.db.mobileApp.update({ where: { id }, data });
  }

  softDelete(id: string, actorId?: string | null) {
    return softDeleteById(this.db.mobileApp, id, actorId);
  }
}
