import { Inject, Injectable } from '@nestjs/common';
import { INNGEST_TOKEN, InngestInstance } from './inngest/types';
import { SMS_PROVIDERS } from './sms/types';
import { nanoid } from 'nanoid';

@Injectable()
export class AppService {
  constructor(
    @Inject(INNGEST_TOKEN)
    private ingest: InngestInstance,
  ) {}

  async getHello(): Promise<string> {
    await this.ingest.send({
      name: 'notification/sms.property_created',
      data: {
        content: '',
        credentials: { apiKey: '' },
        phonenumber: '',
        provider: SMS_PROVIDERS.smsIr,
      },
      id: `user::${nanoid()}:${nanoid()}`,
      user: {
        agencyOwnerId: 'majidzahedi',
      },
    });

    return 'hello';
  }
}
