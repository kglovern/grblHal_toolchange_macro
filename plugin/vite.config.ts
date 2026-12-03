import gsenderPlugin from '@sienci/gsender-plugin-sdk/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [react(), gsenderPlugin()],
    base: './',
    // tc.macro lives in the repo root, one level up
    server: { fs: { allow: ['.', '..'] } },
    build: {
        outDir: 'ui',
        emptyOutDir: true,
        rollupOptions: {
            external: [
                '@sienci/gsender-plugin-sdk',
                '@sienci/gsender-plugin-sdk/react',
            ],
        },
    },
});
