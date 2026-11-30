import { z } from 'zod';
import { slugSchema } from './common';

export const mobilePlatformSchema = z.enum(['ANDROID', 'IOS']);

export const createMobileAppSchema = z.object({
  name: z.string().trim().min(1).max(150),
  slug: slugSchema,
  platform: mobilePlatformSchema,
  packageName: z.string().trim().min(1).max(200),
  storeUrl: z.string().trim().url().max(500).optional().nullable(),
  iconUrl: z.string().trim().url().max(500).optional().nullable(),
  description: z.string().trim().max(2000).optional().nullable(),
  isPublished: z.boolean().default(false),
  sortOrder: z.number().int().nonnegative().default(0),
});

export const updateMobileAppSchema = createMobileAppSchema.partial();

export type CreateMobileAppInput = z.infer<typeof createMobileAppSchema>;
export type UpdateMobileAppInput = z.infer<typeof updateMobileAppSchema>;
