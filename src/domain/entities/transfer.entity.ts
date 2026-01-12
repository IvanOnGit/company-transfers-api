export class Transfer {
  readonly id: string;
  readonly companyId: string;
  readonly amount: number;
  readonly date: Date;

  constructor(id: string, companyId: string, amount: number, date: Date) {
    this.id = id;
    this.companyId = companyId;
    this.amount = amount;
    this.date = date;
  }

  isAfter(date: Date): boolean {
    return this.date >= date;
  }
}
