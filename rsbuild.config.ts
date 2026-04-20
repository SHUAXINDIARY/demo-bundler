import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'

// https://rsbuild.rs/zh/config/
export default defineConfig({
  plugins: [pluginReact()],
  source: {
    entry: {
      index: './src/main.tsx',
    },
  },
  html: {
    template: './rsbuild.html',
    title: 'demo-vite (rsbuild)',
    favicon: './public/favicon.svg',
  },
  output: {
    distPath: {
      root: 'dist-rsbuild',
    },
    assetPrefix: '/',
  },
  server: {
    port: 3000,
    open: false,
  },
  dev: {
    hmr: true,
  },
})
