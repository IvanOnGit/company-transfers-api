import {
  Controller,
  Get,
  Post,
  Body,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import type { CompanyUseCases } from '../../../domain/ports';
import { COMPANY_USE_CASES } from '../../../domain/ports';
import {
  Company,
  CompanyType,
  PymeCompany,
  CorporateCompany,
} from '../../../domain/entities';
import {
  CreateCompanyRequestDto,
  CompanyResponseDto,
} from '../../../application/dtos';

@ApiTags('Companies')
@Controller('companies')
export class CompanyController {
  constructor(
    @Inject(COMPANY_USE_CASES)
    private readonly companyUseCases: CompanyUseCases,
  ) {}

  @Get('with-transfers')
  @ApiOperation({
    summary: 'Obtener empresas con transferencias en el último mes',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de empresas con transferencias',
  })
  async getCompaniesWithTransfers(): Promise<CompanyResponseDto[]> {
    const companies =
      await this.companyUseCases.getCompaniesWithTransfersLastMonth();
    return companies.map((company) => this.toResponseDto(company));
  }

  @Get('recent-adhesions')
  @ApiOperation({ summary: 'Obtener empresas adheridas en el último mes' })
  @ApiResponse({
    status: 200,
    description: 'Lista de empresas adheridas recientemente',
  })
  async getRecentAdhesions(): Promise<CompanyResponseDto[]> {
    const companies = await this.companyUseCases.getCompaniesAdheredLastMonth();
    return companies.map((company) => this.toResponseDto(company));
  }

  @Post('adhesion')
  @ApiOperation({ summary: 'Registrar adhesión de una nueva empresa' })
  @ApiResponse({ status: 201, description: 'Empresa registrada exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async registerAdhesion(
    @Body() dto: CreateCompanyRequestDto,
  ): Promise<CompanyResponseDto> {
    let company: Company;

    if (dto.type === CompanyType.PYME) {
      if (!dto.sector) {
        throw new BadRequestException(
          'El campo sector es requerido para empresas PYME',
        );
      }
      company = await this.companyUseCases.registerPymeAdhesion({
        name: dto.name,
        cuit: dto.cuit,
        sector: dto.sector,
      });
    } else if (dto.type === CompanyType.CORPORATE) {
      if (dto.subsidiaries === undefined) {
        throw new BadRequestException(
          'El campo subsidiaries es requerido para empresas CORPORATE',
        );
      }
      company = await this.companyUseCases.registerCorporateAdhesion({
        name: dto.name,
        cuit: dto.cuit,
        subsidiaries: dto.subsidiaries,
      });
    } else {
      throw new BadRequestException('Tipo de empresa inválido');
    }

    return this.toResponseDto(company);
  }

  private toResponseDto(company: Company): CompanyResponseDto {
    const response: CompanyResponseDto = {
      id: company.id,
      name: company.name,
      cuit: company.cuit,
      type: company.type,
      adhesionDate: company.adhesionDate,
    };

    if (company instanceof PymeCompany) {
      response.sector = company.sector;
    } else if (company instanceof CorporateCompany) {
      response.subsidiaries = company.subsidiaries;
    }

    return response;
  }
}
