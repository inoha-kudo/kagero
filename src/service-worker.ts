import type { InertiaProxyOptions } from './inertia-proxy';
import { kageroWorker } from './worker';

export const kageroServiceWorker = ({
    beforeRequest,
    ...options
}: Partial<InertiaProxyOptions> = {}) => {
    return kageroWorker({
        beforeRequest: async (c, headers) => {
            c.set('raw', c.req.raw.clone());

            await beforeRequest?.(c, headers);
        },
        customFetch: async (c, request) => {
            const raw = c.get('raw');

            const res = await fetch(raw, {
                headers: request.headers,
                referrer: raw.referrer.startsWith(`${new URL(raw.url).origin}/`)
                    ? raw.referrer
                    : '',
                referrerPolicy: raw.referrerPolicy,
            });

            if (res.type === 'opaqueredirect') {
                throw res;
            }

            return res;
        },
        ...options,
    });
};
