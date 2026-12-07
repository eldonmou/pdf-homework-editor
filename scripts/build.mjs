import {cp,mkdir,rm,readdir,readFile,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist/vendor/pdfjs',{recursive:true});
for(const f of ['index.html','styles.css','app.js','manifest.webmanifest','sw.js','icon.svg','icon-192.png','icon-512.png','demo.pdf']) await cp(f,`dist/${f}`);
for(const f of ['pdf.mjs','pdf.worker.mjs']) await cp(`node_modules/pdfjs-dist/legacy/build/${f}`,`dist/vendor/pdfjs/${f}`);
for(const f of ['cmaps','standard_fonts']) await cp(`node_modules/pdfjs-dist/${f}`,`dist/vendor/pdfjs/${f}`,{recursive:true});
await cp('node_modules/pdf-lib/dist/pdf-lib.min.js','dist/vendor/pdf-lib.min.js');
for (const f of ['LICENSE.md','LICENSE']) { try { await cp('node_modules/pdf-lib/'+f,'dist/vendor/pdf-lib-LICENSE.md'); break; } catch(e) { if(e.code!=='ENOENT') throw e; } }
await cp('node_modules/pdfjs-dist/LICENSE','dist/vendor/pdfjs/LICENSE');
const extra=[]; for(const d of ['cmaps','standard_fonts']) for(const f of await readdir('dist/vendor/pdfjs/'+d,{withFileTypes:true})) if(f.isFile()) extra.push('./vendor/pdfjs/'+d+'/'+f.name);
const sw=await readFile('dist/sw.js','utf8'); await writeFile('dist/sw.js',sw.replace('const CORE=[','const CORE=['+extra.map(x=>JSON.stringify(x)+',').join('')));
console.log('Ready: dist/');
