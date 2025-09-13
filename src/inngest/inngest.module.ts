import { Global, Module } from '@nestjs/common';
import { EventSchemas, Inngest } from 'inngest';
import { Events, INNGEST_TOKEN } from './types';
import { DiscoveryModule } from '@nestjs/core';
import { InngestService } from './inngest.service';
import { InngestController } from './inngest.controller';

export const createInngestInstance = () =>
  new Inngest({
    id: 'zoonckan',
    schemas: new EventSchemas().fromRecord<Events>(),
  });

@Global()
@Module({
  imports: [DiscoveryModule],
  controllers: [InngestController],
  providers: [
    InngestService,
    {
      provide: INNGEST_TOKEN,
      useFactory: createInngestInstance,
    },
  ],
  exports: [INNGEST_TOKEN],
})
export class InngestModule {}
