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
        content: 'Hello world!',
        credentials: { apiKey: 'some-api-key' },
        phonenumber: '09399973965',
        provider: SMS_PROVIDERS.kavenegar,
      },
      id: `user/${nanoid()}/property/${nanoid()}`,
      user: {
        agencyOwnerId: 'majidzahedi',
      },
    });

    return 'hello';
  }
}
