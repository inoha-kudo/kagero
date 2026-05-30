import { defineConfig } from 'cf/config';
import * as entrypoint from 'kagero/service' with { type: 'cf-worker' };

export default defineConfig({
    worker: {
        name: 'kagero',
        compatibilityDate: '2026-12-17',
        entrypoint,
        workersDev: false,
        observability: {
            enabled: true,
        },
    },
});
