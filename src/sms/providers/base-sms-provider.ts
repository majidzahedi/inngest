import { Logger } from '@nestjs/common';
import { ISmsProvider, SendSmsRequest, SendSmsResponse } from '../interfaces/sms-provider.interface';

export abstract class BaseSmsProvider implements ISmsProvider {
  protected readonly logger = new Logger(this.constructor.name);

  abstract sendSms(request: SendSmsRequest): Promise<SendSmsResponse>;

  validateCredentials(credentials: { apiKey: string }): boolean {
    return !!credentials.apiKey && credentials.apiKey.trim().length > 0;
  }

  protected handleError(error: any, phoneNumber: string): SendSmsResponse {
    this.logger.error(`Failed to send SMS to ${phoneNumber}`, error);
    return {
      success: false,
      error: error.message || 'Unknown error occurred'
    };
  }
}