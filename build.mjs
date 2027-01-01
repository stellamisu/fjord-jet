// Builds dist/ from original.html. original.html is only read, never changed.
import {readFileSync,writeFileSync,mkdirSync,copyFileSync,rmSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/game',{recursive:true});mkdirSync('dist/vendor',{recursive:true});
let n=0;
let html=readFileSync('original.html','utf8').replace(/<script type="text\/game">([\s\S]*?)<\/script>/g,(_,code)=>{
  const f=`game/${String(++n).padStart(2,'0')}.js`;writeFileSync('dist/'+f,code);
  return `<script type="text/game" src="${f}"></script>`;});
const swap=(a,b)=>{if(!html.includes(a))throw Error('Loader has changed, not found: '+a);html=html.replace(a,()=>b)};
swap('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','vendor/three.min.js');
swap(`s.textContent=list[i].textContent;document.body.append(s)`,
 `s.src=list[i].getAttribute('src');await new Promise(ok=>{s.onload=ok;s.onerror=()=>{fail('A GAME FILE DID NOT LOAD: '+s.src);ok()};document.body.append(s)})`);
copyFileSync('node_modules/three/build/three.min.js','dist/vendor/three.min.js');
writeFileSync('dist/index.html',html);
console.log(`Built dist/ with ${n} game files`);
