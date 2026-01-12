import { Company, CompanyType } from './company.entity';

export class CorporateCompany extends Company {
  readonly type = CompanyType.CORPORATE;
  readonly subsidiaries: number;

  constructor(
    id: string,
    name: string,
    cuit: string,
    adhesionDate: Date,
    subsidiaries: number,
  ) {
    super(id, name, cuit, adhesionDate);
    this.subsidiaries = subsidiaries;
  }
}
