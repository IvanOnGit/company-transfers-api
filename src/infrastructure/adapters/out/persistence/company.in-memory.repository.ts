import { Injectable } from '@nestjs/common';
import {
  Company,
  PymeCompany,
  CorporateCompany,
} from '../../../../domain/entities';
import type { CompanyRepository } from '../../../../domain/ports';

@Injectable()
export class CompanyInMemoryRepository implements CompanyRepository {
  private companies: Company[] = [
    // Empresas adheridas en último mes (Dic 2025 - Ene 2026)
    new PymeCompany(
      '1',
      'TechPyme SRL',
      '30-71234567-0',
      new Date('2025-12-15'),
      'Tecnología',
    ),
    new CorporateCompany(
      '2',
      'Constructora Mega SA',
      '30-71234568-1',
      new Date('2025-12-28'),
      5,
    ),
    new PymeCompany(
      '3',
      'Software Solutions SRL',
      '30-71234569-2',
      new Date('2026-01-05'),
      'Tecnología',
    ),
    // Empresas más viejas
    new CorporateCompany(
      '4',
      'Industrias Acme SA',
      '30-71234570-3',
      new Date('2025-06-01'),
      12,
    ),
    new PymeCompany(
      '5',
      'Panadería Don José SRL',
      '30-71234571-4',
      new Date('2025-03-20'),
      'Alimentación',
    ),
  ];

  async findAll(): Promise<Company[]> {
    return Promise.resolve([...this.companies]);
  }

  async findById(id: string): Promise<Company | null> {
    return Promise.resolve(
      this.companies.find((company) => company.id === id) || null,
    );
  }

  async findAdheredAfter(date: Date): Promise<Company[]> {
    return Promise.resolve(
      this.companies.filter((company) => company.isAdheredAfter(date)),
    );
  }

  async save(company: Company): Promise<Company> {
    this.companies.push(company);
    return Promise.resolve(company);
  }
}
