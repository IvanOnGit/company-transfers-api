import { Injectable } from '@nestjs/common';
import { Transfer } from '../../../../domain/entities';
import type { TransferRepository } from '../../../../domain/ports';

@Injectable()
export class TransferInMemoryRepository implements TransferRepository {
  private transfers: Transfer[] = [
    // Transferencias último mes
    new Transfer('t1', '4', 50000, new Date('2025-12-20')), // Industrias Acme
    new Transfer('t2', '1', 15000, new Date('2026-01-10')), // TechPyme
    new Transfer('t3', '5', 8000, new Date('2025-12-18')), // Panadería Don José
    // Transferencias viejas
    new Transfer('t4', '2', 200000, new Date('2025-08-15')), // Constructora Mega
  ];

  async findAll(): Promise<Transfer[]> {
    return Promise.resolve([...this.transfers]);
  }

  async findByCompanyId(companyId: string): Promise<Transfer[]> {
    return Promise.resolve(
      this.transfers.filter((transfer) => transfer.companyId === companyId),
    );
  }

  async findAfter(date: Date): Promise<Transfer[]> {
    return Promise.resolve(
      this.transfers.filter((transfer) => transfer.isAfter(date)),
    );
  }

  async getCompanyIdsWithTransfersAfter(date: Date): Promise<string[]> {
    const transfers = await this.findAfter(date);
    const uniqueIds = [...new Set(transfers.map((t) => t.companyId))];
    return uniqueIds;
  }
}
