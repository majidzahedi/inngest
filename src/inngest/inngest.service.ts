import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { DiscoveryService, Reflector } from '@nestjs/core';
import { INNGEST_META_DATA } from './inngest.decorator';
import { INNGEST_TOKEN, InngestInstance } from './types';

@Injectable()
export class InngestService implements OnModuleInit {
  constructor(
    private discoveryService: DiscoveryService,
    private reflector: Reflector,
    @Inject(INNGEST_TOKEN)
    private inngest: InngestInstance,
  ) {}

  private handlers: Record<string, Function> = {};

  private logger = new Logger(InngestService.name);

  onModuleInit() {
    const providers = this.discoveryService.getProviders();

    for (const wrapper of providers) {
      const { instance } = wrapper;

      if (!instance || typeof instance !== 'object') continue;

      const prototype = Object.getPrototypeOf(instance);
      const methodNames = Object.getOwnPropertyNames(prototype).filter(
        (method) =>
          method !== 'constructor' && typeof instance[method] === 'function',
      );

      for (const methodName of methodNames) {
        const methodRef = prototype[methodName];
        const meta = this.reflector.get(INNGEST_META_DATA, methodRef);

        if (meta) {
          const boundHandler = instance[methodName].bind(instance);

          this.logger.log(
            `Registering Inngest function "${meta.arg0?.id}" for event "${meta.arg1?.event}"`,
          );

          // Register with Inngest
          this.inngest.createFunction(
            meta.arg0, // function config
            meta.arg1, // trigger config
            boundHandler, // the actual handler
          );
        }
      }
    }
  }
}
