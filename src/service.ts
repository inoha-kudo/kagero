import type { PageObject } from '@hono/inertia';
import { WorkerEntrypoint } from 'cloudflare:workers';
import { rootView as laravelRootView } from './laravel/root-view';
import type { Manifest } from './root-view';
import { kageroWorker } from './worker';

interface KageroProxyOptions {
    version?: string | null;
    rootView?: (page: PageObject) => string | Promise<string>;
    env?: {
        KAGERO_BACKEND_URL?: string;
        KAGERO_API_KEY?: string;
    };
}

export default class extends WorkerEntrypoint<
    NonNullable<KageroProxyOptions['env']>
> {
    async fetch() {
        return new Response(null, { status: 404 });
    }

    proxy(
        request: Request,
        { version, rootView, env = this.env }: KageroProxyOptions = {},
    ) {
        return kageroWorker({
            version,
            rootView: rootView && (async (page) => rootView(page)),
        }).fetch(request, env);
    }

    proxyForLaravel(request: Request, manifest: Manifest, env = this.env) {
        return this.proxy(request, {
            version: manifest.version,
            rootView: laravelRootView(manifest),
            env,
        });
    }
}
