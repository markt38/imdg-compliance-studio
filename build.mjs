import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist/vendor',{recursive:true});await copyFile('index.html','dist/index.html');for(const f of ['pdf','pdf.worker'])await copyFile('node_modules/pdfjs-dist/legacy/build/'+f+'.mjs','dist/vendor/'+f+'.mjs');

await import('./build-offline.mjs');
