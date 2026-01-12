import { Transfer } from '../../entities';

export interface TransferRepository {
  findAll(): Promise<Transfer[]>;
  findByCompanyId(companyId: string): Promise<Transfer[]>;
  findAfter(date: Date): Promise<Transfer[]>;
  getCompanyIdsWithTransfersAfter(date: Date): Promise<string[]>;
}

export const TRANSFER_REPOSITORY = Symbol('TransferRepository');
