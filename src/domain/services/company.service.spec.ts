import { Test, TestingModule } from '@nestjs/testing';
import { CompanyService } from './company.service';
import { COMPANY_REPOSITORY, TRANSFER_REPOSITORY } from '../ports';
import { Company, PymeCompany, CorporateCompany } from '../entities';

describe('CompanyService', () => {
  let service: CompanyService;
  let mockCompanyRepository: {
    findAll: jest.Mock;
    findById: jest.Mock;
    findAdheredAfter: jest.Mock;
    save: jest.Mock;
  };
  let mockTransferRepository: {
    findAll: jest.Mock;
    findAfter: jest.Mock;
    getCompanyIdsWithTransfersAfter: jest.Mock;
  };

  beforeEach(async () => {
    mockCompanyRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      findAdheredAfter: jest.fn(),
      save: jest.fn(),
    };

    mockTransferRepository = {
      findAll: jest.fn(),
      findAfter: jest.fn(),
      getCompanyIdsWithTransfersAfter: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompanyService,
        {
          provide: COMPANY_REPOSITORY,
          useValue: mockCompanyRepository,
        },
        {
          provide: TRANSFER_REPOSITORY,
          useValue: mockTransferRepository,
        },
      ],
    }).compile();

    service = module.get<CompanyService>(CompanyService);
  });

  describe('getCompaniesWithTransfersLastMonth', () => {
    it('debe retornar empresas que tienen transferencias en el último mes', async () => {
      const companies = [
        new PymeCompany(
          '1',
          'TechPyme SRL',
          '30-71234567-0',
          new Date('2025-12-15'),
          'Tecnología',
        ),
        new CorporateCompany(
          '2',
          'Acme SA',
          '30-71234568-1',
          new Date('2025-06-01'),
          5,
        ),
      ];

      mockCompanyRepository.findAll.mockResolvedValue(companies);
      mockTransferRepository.getCompanyIdsWithTransfersAfter.mockResolvedValue([
        '1',
      ]);

      const result = await service.getCompaniesWithTransfersLastMonth();

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('1');
      expect(result[0].name).toBe('TechPyme SRL');
    });

    it('debe retornar array vacío si no hay transferencias en el último mes', async () => {
      mockCompanyRepository.findAll.mockResolvedValue([]);
      mockTransferRepository.getCompanyIdsWithTransfersAfter.mockResolvedValue(
        [],
      );

      const result = await service.getCompaniesWithTransfersLastMonth();

      expect(result).toHaveLength(0);
    });
  });

  describe('getCompaniesAdheredLastMonth', () => {
    it('debe retornar empresas adheridas en el último mes', async () => {
      const recentCompanies = [
        new PymeCompany(
          '1',
          'TechPyme SRL',
          '30-71234567-0',
          new Date('2025-12-15'),
          'Tecnología',
        ),
      ];

      mockCompanyRepository.findAdheredAfter.mockResolvedValue(recentCompanies);

      const result = await service.getCompaniesAdheredLastMonth();

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('TechPyme SRL');
    });
  });

  describe('registerPymeAdhesion', () => {
    it('debe registrar una nueva empresa PYME', async () => {
      const pymeData = {
        name: 'Nueva Pyme SRL',
        cuit: '30-12345678-9',
        sector: 'Comercio',
      };

      mockCompanyRepository.save.mockImplementation(
        (company: Company): Promise<Company> => Promise.resolve(company),
      );

      const result = await service.registerPymeAdhesion(pymeData);

      expect(result).toBeInstanceOf(PymeCompany);
      expect(result.name).toBe('Nueva Pyme SRL');
      expect(result.cuit).toBe('30-12345678-9');
      expect((result as PymeCompany).sector).toBe('Comercio');
      expect(mockCompanyRepository.save).toHaveBeenCalledTimes(1);
    });
  });

  describe('registerCorporateAdhesion', () => {
    it('debe registrar una nueva empresa CORPORATE', async () => {
      const corporateData = {
        name: 'Gran Corp SA',
        cuit: '30-98765432-1',
        subsidiaries: 10,
      };

      mockCompanyRepository.save.mockImplementation(
        (company: Company): Promise<Company> => Promise.resolve(company),
      );

      const result = await service.registerCorporateAdhesion(corporateData);

      expect(result).toBeInstanceOf(CorporateCompany);
      expect(result.name).toBe('Gran Corp SA');
      expect(result.cuit).toBe('30-98765432-1');
      expect((result as CorporateCompany).subsidiaries).toBe(10);
      expect(mockCompanyRepository.save).toHaveBeenCalledTimes(1);
    });
  });
});
