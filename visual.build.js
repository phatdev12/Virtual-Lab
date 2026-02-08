const esbuild = require('esbuild');
const copyStaticFiles = require('esbuild-copy-static-files');

esbuild.build({
  entryPoints: ['./visual/main.ts', './visual/renderer.ts'],
  bundle: true,
  outdir: './dist',
  platform: 'node',
  external: ['electron'],
  plugins: [
    copyStaticFiles({
      src: './visual/index.html',
      dest: './dist/index.html',
    })
  ],
}).catch(() => process.exit(1));
