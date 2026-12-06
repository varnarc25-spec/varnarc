import { Inject, Injectable } from '@nestjs/common';
import { REPOS, type Repositories } from '../../database/database.module';
import type { AffidavitCandidateQuery } from '@varnarc/validation';

@Injectable()
export class EciAffidavitsService {
  constructor(@Inject(REPOS) private readonly repos: Repositories) {}

  summary() {
    return this.repos.eciAffidavits.summary();
  }

  filters() {
    return this.repos.eciAffidavits.filterOptions();
  }

  list(query: AffidavitCandidateQuery) {
    return this.repos.eciAffidavits.list(query);
  }
}
