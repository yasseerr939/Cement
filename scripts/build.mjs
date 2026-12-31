import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const parts=['engine.js','art.js','app.js'].map(x=>read('src/'+x));
const html=read('src/shell.html').replace('<!-- CEMENT_BUILD -->','<script>\n"use strict";\n'+parts.join('\n')+'\n</script>');
writeFileSync(resolve(root,'index.html'),html);
console.log('Built standalone index.html ('+Buffer.byteLength(html)+' bytes)');
