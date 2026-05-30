import { defineConfig } from 'cf/config';
import * as entrypoint from 'kagero/service' with { type: 'cf-worker' };

export default defineConfig({
    worker: {
        name: 'kagero',
        compatibilityDate: '2026-12-16',
        entrypoint,
        workersDev: false,
        previewUrls: false,
        observability: {
            enabled: true,
        },
    },
});
