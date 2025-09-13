// inngest.controller.ts
import { Controller, Inject, All, Req, Res } from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';
import { Inngest } from 'inngest';
import { serve } from 'inngest/fastify';
import { INNGEST_TOKEN } from './types';

@Controller('/api/inngest')
export class InngestController {
  constructor(@Inject(INNGEST_TOKEN) private readonly inngest: Inngest) {}

  @All()
  async handleInngest(@Req() req: FastifyRequest, @Res() res: FastifyReply) {
    // Create the Inngest serve handler once
    const serveHandler = serve({
      client: this.inngest,
      functions: this.inngest.funcs, // collected from InngestService
    });

    // Convert Nest’s Fastify req/res into raw Node req/res
    const rawReq = req.raw;
    const rawRes = res.raw;

    // Let Inngest handle the request
    // @ts-ignore
    await serveHandler(req, res);

    // Tell Fastify we’ve handled the response ourselves
    return res;
  }
}
