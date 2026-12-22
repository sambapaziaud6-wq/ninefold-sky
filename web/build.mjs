// Bundles src/main.js (three.js + three-vrm + game) into game.js. Run: node build.mjs
import { build } from 'esbuild';
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], outfile: 'game.js', legalComments: 'none' });
console.log('built game.js');
