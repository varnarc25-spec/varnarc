import { NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { MobileAppsService } from './mobile-apps.service';

describe('MobileAppsService', () => {
  it('rejects a missing app before update', async () => {
    const repos = {
      mobileApps: {
        findById: vi.fn().mockResolvedValue(null),
        update: vi.fn(),
      },
    };
    const service = new MobileAppsService(repos as never);
    await expect(service.update('missing', { name: 'App' }, 'user')).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(repos.mobileApps.update).not.toHaveBeenCalled();
  });
});
