// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  // Sin Vercel Image Optimization: las imágenes se sirven tal cual
  // (las fotos de EasyBroker vienen directo desde su CDN).
  adapter: vercel(),
  image: {
    service: passthroughImageService()
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
