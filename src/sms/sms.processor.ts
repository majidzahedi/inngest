import { Injectable, Logger } from '@nestjs/common';
import {
  InngestFunction,
  InngestFunctionHandler,
} from 'src/inngest/inngest.decorator';
import { SmsProcessorService } from './sms-processor.service';
import e from 'express';

@Injectable()
export class SmsProccessor {
  constructor(private sms: SmsProcessorService) {}
  private logger = new Logger(SmsProccessor.name);

  @InngestFunction(
    { id: 'propertyCreated', retries: 3, debounce: { period: '10s' } },
    { event: 'notification/sms.property_created' },
  )
  async propertyCreated({
    event,
    step,
  }: Parameters<
    InngestFunctionHandler<'notification/sms.property_created'>
  >[0]) {
    this.logger.debug('propertycreated', { event });

    return await this.sms.processSms(
      event.data.provider,
      event.data.phonenumber,
      event.data.content,
      event.data.credentials,
    );
  }
}
