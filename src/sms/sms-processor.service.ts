import { Injectable, Logger } from '@nestjs/common';
import { SMS_PROVIDERS } from './types';
import { ISmsProvider, SendSmsRequest, SendSmsResponse } from './interfaces/sms-provider.interface';
import { KavenegarProvider } from './providers/kavenegar.provider';
import { SmsIrProvider } from './providers/sms-ir.provider';
import { WebBoProvider } from './providers/webbo.provider';

@Injectable()
export class SmsProcessorService {
  private readonly logger = new Logger(SmsProcessorService.name);
  private readonly providers: Map<SMS_PROVIDERS, ISmsProvider>;

  constructor(
    private readonly kavenegarProvider: KavenegarProvider,
    private readonly smsIrProvider: SmsIrProvider,
    private readonly webBoProvider: WebBoProvider,
  ) {
    this.providers = new Map<SMS_PROVIDERS, ISmsProvider>([
      [SMS_PROVIDERS.kavenegar, this.kavenegarProvider],
      [SMS_PROVIDERS.smsIr, this.smsIrProvider],
      [SMS_PROVIDERS.webBo, this.webBoProvider],
    ]);
  }

  async processSms(
    provider: SMS_PROVIDERS,
    phoneNumber: string,
    content: string,
    credentials: { apiKey: string }
  ): Promise<SendSmsResponse> {
    this.logger.log(`Processing SMS for provider: ${SMS_PROVIDERS[provider]}`);

    const smsProvider = this.providers.get(provider);
    if (!smsProvider) {
      throw new Error(`SMS provider ${SMS_PROVIDERS[provider]} not found`);
    }

    const request: SendSmsRequest = {
      phoneNumber,
      content,
      credentials,
    };

    return await smsProvider.sendSms(request);
  }

  getAvailableProviders(): SMS_PROVIDERS[] {
    return Array.from(this.providers.keys());
  }

  isProviderSupported(provider: SMS_PROVIDERS): boolean {
    return this.providers.has(provider);
  }
}