import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    // Relative addresses let one build run at any path, such as geckox.net/farm.
    base: './',
    plugins: [laravel({ input: ['resources/css/app.css', 'resources/js/app.tsx'] }), react()],
    // The Content Security Policy takes no scripts or fonts from inside other files.
    build: { assetsInlineLimit: 0 },
    test: { include: ['resources/js/**/*.test.ts'] },
});
