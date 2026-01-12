import { Company, CompanyType } from './company.entity';

export class PymeCompany extends Company {
  readonly type = CompanyType.PYME;
  readonly sector: string;

  constructor(
    id: string,
    name: string,
    cuit: string,
    adhesionDate: Date,
    sector: string,
  ) {
    super(id, name, cuit, adhesionDate);
    this.sector = sector;
  }
}
