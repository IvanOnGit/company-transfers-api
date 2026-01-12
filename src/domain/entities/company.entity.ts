export enum CompanyType {
  PYME = 'PYME',
  CORPORATE = 'CORPORATE',
}

export abstract class Company {
  readonly id: string;
  readonly name: string;
  readonly cuit: string;
  readonly adhesionDate: Date;
  abstract readonly type: CompanyType;

  constructor(id: string, name: string, cuit: string, adhesionDate: Date) {
    this.id = id;
    this.name = name;
    this.cuit = cuit;
    this.adhesionDate = adhesionDate;
  }

  isAdheredAfter(date: Date): boolean {
    return this.adhesionDate >= date;
  }
}
