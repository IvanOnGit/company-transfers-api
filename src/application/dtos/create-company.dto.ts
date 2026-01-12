import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsEnum,
  IsOptional,
} from 'class-validator';
import { CompanyType } from '../../domain/entities';

export class CreatePymeRequestDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  cuit: string;

  @IsString()
  @IsNotEmpty()
  sector: string;
}

export class CreateCorporateRequestDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  cuit: string;

  @IsInt()
  @Min(0)
  subsidiaries: number;
}

export class CreateCompanyRequestDto {
  @IsEnum(CompanyType)
  type: CompanyType;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  cuit: string;

  @IsString()
  @IsOptional()
  sector?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  subsidiaries?: number;
}
