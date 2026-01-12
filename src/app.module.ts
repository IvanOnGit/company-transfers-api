import { Module } from '@nestjs/common';
import { CompanyController } from './infrastructure/adapters/in';
import { CompanyService } from './domain/services';
import {
  CompanyInMemoryRepository,
  TransferInMemoryRepository,
} from './infrastructure/adapters/out/persistence';
import { COMPANY_REPOSITORY, TRANSFER_REPOSITORY } from './domain/ports/out';
import { COMPANY_USE_CASES } from './domain/ports/in';

@Module({
  imports: [],
  controllers: [CompanyController],
  providers: [
    {
      provide: COMPANY_REPOSITORY,
      useClass: CompanyInMemoryRepository,
    },
    {
      provide: TRANSFER_REPOSITORY,
      useClass: TransferInMemoryRepository,
    },
    {
      provide: COMPANY_USE_CASES,
      useClass: CompanyService,
    },
  ],
})
export class AppModule {}
