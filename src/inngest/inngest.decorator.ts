import { SetMetadata } from '@nestjs/common';
import { Inngest } from 'inngest';
import { InngestInstance, Events } from './types';

export const INNGEST_META_DATA = Symbol('INNGEST_META_DATA');

type arg0 = Parameters<InngestInstance['createFunction']>[0];
type arg1 = Parameters<InngestInstance['createFunction']>[1];

export const InngestFunction = <T extends keyof Events>(
  arg0: arg0,
  arg1: arg1 & { event: T },
) => SetMetadata(INNGEST_META_DATA, { arg0, arg1 });

export type InngestFunctionHandler<T extends keyof Events> = (context: {
  event: { name: T; data: Events[T]['data'] };
  step: Parameters<Parameters<InngestInstance['createFunction']>[2]>[0]['step'];
}) => Promise<any>;
