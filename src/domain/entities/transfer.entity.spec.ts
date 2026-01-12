import { Transfer } from './transfer.entity';

describe('Transfer Entity', () => {
  it('debe crear una transferencia correctamente', () => {
    const transfer = new Transfer(
      't1',
      'company-1',
      50000,
      new Date('2025-12-20'),
    );

    expect(transfer.id).toBe('t1');
    expect(transfer.companyId).toBe('company-1');
    expect(transfer.amount).toBe(50000);
  });

  it('isAfter debe retornar true si la transferencia es posterior a la fecha', () => {
    const transfer = new Transfer(
      't1',
      'company-1',
      50000,
      new Date('2025-12-20'),
    );

    const beforeDate = new Date('2025-12-01');
    const afterDate = new Date('2025-12-25');

    expect(transfer.isAfter(beforeDate)).toBe(true);
    expect(transfer.isAfter(afterDate)).toBe(false);
  });
});
