import { SMS_PROVIDERS } from 'src/sms/types';
import { createInngestInstance } from '../inngest.module';

export const INNGEST_TOKEN = Symbol('INNGEST_TOKEN');

type PropertyCreated = {
  data: {
    phonenumber: string;
    provider: SMS_PROVIDERS;
    content: string;
    credentials: { apiKey: string };
  };
  user: {
    agencyOwnerId: string;
  };
};

type LoginOtp = {
  data: {
    phonenumber: string;
    otp: string;
  };
};

export type Events = {
  'notification/sms.property_created': PropertyCreated;

  'notification/account.login': LoginOtp;
};

export type InngestInstance = ReturnType<typeof createInngestInstance>;
