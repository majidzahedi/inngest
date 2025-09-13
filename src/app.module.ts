import { Global, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InngestModule } from './inngest/inngest.module';
import { SmsModule } from './sms/sms.module';

@Module({
  imports: [InngestModule, SmsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
