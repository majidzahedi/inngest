import { Module } from '@nestjs/common';
import { SmsProcessorService } from './sms-processor.service';
import { KavenegarProvider } from './providers/kavenegar.provider';
import { SmsIrProvider } from './providers/sms-ir.provider';
import { WebBoProvider } from './providers/webbo.provider';
import { SmsProccessor } from './sms.processor';

@Module({
  providers: [
    SmsProcessorService,
    KavenegarProvider,
    SmsIrProvider,
    WebBoProvider,
    SmsProccessor,
  ],
  exports: [SmsProcessorService],
})
export class SmsModule {}
