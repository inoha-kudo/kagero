import type { PageObject } from '@hono/inertia';
import { WorkerEntrypoint } from 'cloudflare:workers';
import { kageroWorker } from './worker';

interface KageroServiceOptions {
    version?: string | null;
    rootView?: (page: PageObject) => string | Promise<string>;
    env?: {
        KAGERO_BACKEND_URL?: string;
        KAGERO_API_KEY?: string;
    };
}

export default class extends WorkerEntrypoint {
    async fetch() {
        return new Response(null, { status: 404 });
    }

    proxy(
        request: Request,
        { version, rootView, env }: KageroServiceOptions = {},
    ) {
        return kageroWorker({
            version,
            rootView: rootView && (async (page) => rootView(page)),
        }).fetch(request, env ?? this.env);
    }
}
