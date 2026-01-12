import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Company, PymeCompany, CorporateCompany } from '../entities';
import type {
  CompanyUseCases,
  CreatePymeDto,
  CreateCorporateDto,
  CompanyRepository,
  TransferRepository,
} from '../ports';

import { COMPANY_REPOSITORY, TRANSFER_REPOSITORY } from '../ports';

@Injectable()
export class CompanyService implements CompanyUseCases {
  constructor(
    @Inject(COMPANY_REPOSITORY)
    private readonly companyRepository: CompanyRepository,
    @Inject(TRANSFER_REPOSITORY)
    private readonly transferRepository: TransferRepository,
  ) {}

  async getCompaniesWithTransfersLastMonth(): Promise<Company[]> {
    const oneMonthAgo = this.getOneMonthAgo();

    const companyIds =
      await this.transferRepository.getCompanyIdsWithTransfersAfter(
        oneMonthAgo,
      );

    const companies = await this.companyRepository.findAll();

    return companies.filter((company) => companyIds.includes(company.id));
  }

  async getCompaniesAdheredLastMonth(): Promise<Company[]> {
    const oneMonthAgo = this.getOneMonthAgo();
    return this.companyRepository.findAdheredAfter(oneMonthAgo);
  }

  async registerPymeAdhesion(data: CreatePymeDto): Promise<Company> {
    const pyme = new PymeCompany(
      uuidv4(),
      data.name,
      data.cuit,
      new Date(),
      data.sector,
    );

    return this.companyRepository.save(pyme);
  }

  async registerCorporateAdhesion(data: CreateCorporateDto): Promise<Company> {
    const corporate = new CorporateCompany(
      uuidv4(),
      data.name,
      data.cuit,
      new Date(),
      data.subsidiaries,
    );

    return this.companyRepository.save(corporate);
  }

  private getOneMonthAgo(): Date {
    const now = new Date();
    const oneMonthAgo = new Date(now);
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    return oneMonthAgo;
  }
}
