// Pull the humanoid hero specs out of goldstack-3d-chars.js and the HEROES table out of the game file.
const fs=require('fs'); const src=fs.readFileSync(process.argv[2],'utf8'), game=fs.readFileSync(process.argv[3],'utf8');
const a=src.indexOf('const HORN='), lines=src.slice(a).split('\n'); let body=[];
for(const l of lines){ if(l.startsWith('const HORN=')||l.startsWith('def(')||(body.length&&(l.startsWith(' ')||!l.trim()))) body.push(l); else if(body.length>3) break; }
const DEFS={}; const def=(k,s)=>{ DEFS[k]=s; };
new Function('def','G_','TAU', body.join('\n'))(def,{},Math.PI*2);
const H={}; const re=/^\s+([a-z0-9_]+):\s*\{name:'([^']*)',\s*sprite:'([^']*)',\s*rarity:'([^']*)'.*?h:([\d.]+).*?attack:'([a-z]+)'/;
for(const l of game.split('\n')){ const m=l.match(re); if(m) H[m[1]]={name:m[2],sprite:m[3],rarity:m[4],h:+m[5],attack:m[6]}; }
const out={}; const keyOf=k=>k==='ronin'?'hero':k;
for(const k in H){ const d=DEFS[keyOf(k)]||DEFS[H[k].sprite]; if(!d||d.type!=='human') continue; const c=JSON.parse(JSON.stringify(d,(kk,v)=>typeof v==='function'?undefined:v)); out[k]=Object.assign({hero:H[k]},c); }
fs.writeFileSync(process.argv[4],JSON.stringify(out,null,1)); console.log(Object.keys(out).length,'humanoid heroes;', Object.keys(H).length,'heroes total; skipped:',Object.keys(H).filter(k=>!out[k]).join(' '));
