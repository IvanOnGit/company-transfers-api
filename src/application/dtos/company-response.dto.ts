import { CompanyType } from '../../domain/entities';

export class CompanyResponseDto {
  id: string;
  name: string;
  cuit: string;
  type: CompanyType;
  adhesionDate: Date;
  sector?: string;
  subsidiaries?: number;
}
