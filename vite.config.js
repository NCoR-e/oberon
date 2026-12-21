import { defineConfig } from 'vite';
import autoprefixer from 'autoprefixer';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const pagesRoot = resolve(projectRoot, 'src/pages');

export default defineConfig({
    root: pagesRoot,
    publicDir: resolve(projectRoot, 'static'),
    envDir: projectRoot,
    appType: 'mpa',

    server: {
        open: '/login/',
    },

    build: {
        outDir: resolve(projectRoot, 'dist'),
        emptyOutDir: true,

        rollupOptions: {
            input: {
                login: resolve(pagesRoot, 'login/index.html'),
            },
        },
    },

    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            '@lib': fileURLToPath(new URL('./src/lib', import.meta.url)),
            '@static': fileURLToPath(new URL('./static', import.meta.url)),
            '@helpers': fileURLToPath(new URL('./src/helpers', import.meta.url)),
            '@pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
            '@modules': fileURLToPath(new URL('./src/modules', import.meta.url)),
            '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
            '@styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
            '@server': fileURLToPath(new URL('./src/server', import.meta.url)),
        },
    },

    css: {
        devSourcemap: false,
        preprocessorOptions: {
            scss: {
                api: 'modern-compiler',
            },
        },

        postcss: {
            plugins: [autoprefixer()],
        },

        modules: {
            localsConvention: 'camelCaseOnly',
            generateScopedName: '[name]__[local]__[hash:base64:5]',
        }
    },
});
