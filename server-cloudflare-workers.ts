import { createRequestHandler, logDevReady } from '@remix-run/cloudflare';
import * as build from '@remix-run/dev/server-build';
import { setApiUrl } from '~/constants';

if (process.env.NODE_ENV === 'development') {
  logDevReady(build);
}

const handleRemixRequest = createRequestHandler(build, process.env.NODE_ENV);

interface Env {
  VENDURE_API_URL?: string;
  [key: string]: unknown;
}

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<Response> {
    if (typeof env.VENDURE_API_URL === 'string') {
      setApiUrl(env.VENDURE_API_URL);
    }

    return handleRemixRequest(request, {
      cloudflare: { env, ctx },
      ...env,
    });
  },
};
