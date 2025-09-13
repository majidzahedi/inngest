import { Injectable, Logger } from '@nestjs/common';
import {
  InngestFunction,
  InngestFunctionHandler,
} from 'src/inngest/inngest.decorator';

@Injectable()
export class SmsProccessor {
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

    return { msg: 'hello' };
  }
}
