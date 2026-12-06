import { Prisma, type PrismaClient } from '@prisma/client';

export type AffidavitListParams = {
  page: number;
  limit: number;
  electionId?: number;
  state?: string;
  status?: 'Accepted' | 'Rejected' | 'Withdrawn';
  q?: string;
};

export type AffidavitCandidateRow = {
  id: string;
  name: string;
  party: string;
  status: string;
  state: string;
  constituency: string;
  election: string;
  house: string;
  pollKind: string;
  year: number;
  photoUrl: string | null;
  profileUrl: string;
};

function filters(params: AffidavitListParams) {
  return Prisma.sql`
    WHERE 1 = 1
    ${params.electionId ? Prisma.sql`AND e.id = ${params.electionId}` : Prisma.empty}
    ${params.state ? Prisma.sql`AND s.name = ${params.state}` : Prisma.empty}
    ${params.status ? Prisma.sql`AND n.status = ${params.status}` : Prisma.empty}
    ${params.q ? Prisma.sql`AND n.name ILIKE ${'%' + params.q + '%'}` : Prisma.empty}
  `;
}

const FROM = Prisma.sql`
  FROM eci.nominations n
  JOIN eci.election_segments es ON es.id = n.segment_id
  JOIN eci.elections e ON e.id = es.election_id
  JOIN eci.parties p ON p.id = n.party_id
  JOIN eci.constituencies c ON c.id = n.constituency_id
  JOIN eci.states s ON s.id = c.state_id
`;

export class EciAffidavitRepository {
  constructor(private readonly db: PrismaClient) {}

  async summary() {
    const [counts] = await this.db.$queryRaw<
      {
        nominations: number;
        accepted: number;
        rejected: number;
        withdrawn: number;
        elections: number;
      }[]
    >`
      SELECT
        count(*)::int AS nominations,
        count(*) FILTER (WHERE n.status = 'Accepted')::int AS accepted,
        count(*) FILTER (WHERE n.status = 'Rejected')::int AS rejected,
        count(*) FILTER (WHERE n.status = 'Withdrawn')::int AS withdrawn,
        count(DISTINCT e.id)::int AS elections
      FROM eci.nominations n
      JOIN eci.election_segments es ON es.id = n.segment_id
      JOIN eci.elections e ON e.id = es.election_id
    `;
    return counts ?? { nominations: 0, accepted: 0, rejected: 0, withdrawn: 0, elections: 0 };
  }

  async filterOptions() {
    const elections = await this.db.$queryRaw<{ id: number; name: string; year: number }[]>`
      SELECT id, name, year FROM eci.elections ORDER BY year DESC, name
    `;
    const states = await this.db.$queryRaw<{ name: string }[]>`
      SELECT name FROM eci.states ORDER BY name
    `;
    return { elections, states: states.map((row) => row.name) };
  }

  async list(params: AffidavitListParams) {
    const where = filters(params);
    const offset = (params.page - 1) * params.limit;
    const [countRow] = await this.db.$queryRaw<{ total: number }[]>`
      SELECT count(*)::int AS total
      ${FROM}
      ${where}
    `;
    const items = await this.db.$queryRaw<AffidavitCandidateRow[]>`
      SELECT
        n.id::text AS id,
        n.name,
        p.name AS party,
        n.status,
        s.name AS state,
        c.name AS constituency,
        e.name AS election,
        es.house AS "house",
        es.poll_kind AS "pollKind",
        e.year,
        n.photo_url AS "photoUrl",
        n.profile_url AS "profileUrl"
      ${FROM}
      ${where}
      ORDER BY e.year DESC, e.name, s.name, c.name, n.name
      LIMIT ${params.limit} OFFSET ${offset}
    `;
    return { items, total: countRow?.total ?? 0 };
  }
}
