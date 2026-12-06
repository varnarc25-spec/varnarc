import { z } from 'zod';

const emptyToUndefined = (value: unknown) =>
  value === '' || value === undefined ? undefined : value;

export const affidavitCandidateQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
  electionId: z.preprocess(emptyToUndefined, z.coerce.number().int().positive().optional()),
  state: z.preprocess(emptyToUndefined, z.string().trim().max(80).optional()),
  status: z.preprocess(emptyToUndefined, z.enum(['Accepted', 'Rejected', 'Withdrawn']).optional()),
  q: z.preprocess(emptyToUndefined, z.string().trim().max(120).optional()),
});

export type AffidavitCandidateQuery = z.infer<typeof affidavitCandidateQuerySchema>;
