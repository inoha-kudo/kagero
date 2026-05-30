import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite-plus';

export default defineConfig({
    plugins: [cloudflare()],
    build: {
        minify: true,
    },
    fmt: {
        printWidth: 80,
        singleQuote: true,
        tabWidth: 4,
    },
    lint: {
        options: {
            typeAware: true,
            typeCheck: true,
        },
    },
});
