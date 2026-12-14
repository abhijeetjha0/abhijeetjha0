import { defineConfig, loadEnv } from 'vite'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    return {
        base: '/abhijeetjha0/',
        define: {
            'process.env.VITE_AI_BACKEND_URL': JSON.stringify(env.VITE_AI_BACKEND_URL)
        },
        plugins: [
            react(),
            babel({ presets: [reactCompilerPreset()] }),
        ],
        build: {
            rolldownOptions: {
                output: {
                    codeSplitting: {
                        groups: [
                            {
                                name: 'vendor-react',
                                test: /node_modules[\\/](?:react|react-dom|react-router)[\\/]/,
                            },
                            {
                                name: 'vendor-bootstrap',
                                test: /node_modules[\\/]react-bootstrap[\\/]/,
                            },
                            {
                                name: 'vendor-markdown',
                                test: /node_modules[\\/](?:react-markdown|remark-gfm)[\\/]/,
                            },
                            {
                                name: 'vendor-i18n',
                                test: /node_modules[\\/](?:i18next|react-i18next)[\\/]/,
                            },
                        ],
                    },
                },
            },
        },
    };
});
