import { Company } from '../../entities';

export interface CompanyRepository {
  findAll(): Promise<Company[]>;
  findById(id: string): Promise<Company | null>;
  findAdheredAfter(date: Date): Promise<Company[]>;
  save(company: Company): Promise<Company>;
}

export const COMPANY_REPOSITORY = Symbol('CompanyRepository');
