import { PymeCompany, CorporateCompany, CompanyType } from './index';

describe('Company Entities', () => {
  describe('PymeCompany', () => {
    it('debe crear una empresa PYME correctamente', () => {
      const pyme = new PymeCompany(
        '1',
        'Test Pyme SRL',
        '30-12345678-9',
        new Date('2025-12-15'),
        'Tecnología',
      );

      expect(pyme.id).toBe('1');
      expect(pyme.name).toBe('Test Pyme SRL');
      expect(pyme.cuit).toBe('30-12345678-9');
      expect(pyme.type).toBe(CompanyType.PYME);
      expect(pyme.sector).toBe('Tecnología');
    });

    it('isAdheredAfter debe retornar true si la fecha de adhesión es posterior', () => {
      const pyme = new PymeCompany(
        '1',
        'Test Pyme SRL',
        '30-12345678-9',
        new Date('2025-12-15'),
        'Tecnología',
      );

      const beforeDate = new Date('2025-12-01');
      const afterDate = new Date('2025-12-20');

      expect(pyme.isAdheredAfter(beforeDate)).toBe(true);
      expect(pyme.isAdheredAfter(afterDate)).toBe(false);
    });
  });

  describe('CorporateCompany', () => {
    it('debe crear una empresa CORPORATE correctamente', () => {
      const corporate = new CorporateCompany(
        '2',
        'Gran Corp SA',
        '30-98765432-1',
        new Date('2025-06-01'),
        8,
      );

      expect(corporate.id).toBe('2');
      expect(corporate.name).toBe('Gran Corp SA');
      expect(corporate.type).toBe(CompanyType.CORPORATE);
      expect(corporate.subsidiaries).toBe(8);
    });
  });
});
