import { Company } from '../../entities';

export interface CreatePymeDto {
  name: string;
  cuit: string;
  sector: string;
}

export interface CreateCorporateDto {
  name: string;
  cuit: string;
  subsidiaries: number;
}

export interface CompanyUseCases {
  getCompaniesWithTransfersLastMonth(): Promise<Company[]>;
  getCompaniesAdheredLastMonth(): Promise<Company[]>;
  registerPymeAdhesion(data: CreatePymeDto): Promise<Company>;
  registerCorporateAdhesion(data: CreateCorporateDto): Promise<Company>;
}

export const COMPANY_USE_CASES = Symbol('CompanyUseCases');
