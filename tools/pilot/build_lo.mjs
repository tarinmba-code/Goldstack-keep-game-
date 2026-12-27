import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions';
import {simplifyPrimitive,weldPrimitive,prune} from '@gltf-transform/functions';import {MeshoptDecoder,MeshoptEncoder,MeshoptSimplifier} from 'meshoptimizer';
import fs from 'fs';import path from 'path';import crypto from 'crypto';
await MeshoptDecoder.ready;await MeshoptEncoder.ready;await MeshoptSimplifier.ready;
const D='/home/claude/goldstack-keep-game-/assets/models/';fs.mkdirSync(D+'lo',{recursive:true});
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
const out={};let tot=0;
for(const f of fs.readdirSync(D).filter(f=>/^tr_/.test(f)||/^t_(bandit|oni|e[a-z]+|kspawn|kcrab|kwyrm|kspit)-/.test(f))){
 const d=await io.read(D+f);for(const a of d.getRoot().listAnimations())a.dispose();
 for(const m of d.getRoot().listMaterials())m.setBaseColorTexture(null);
 let t=0,t0=0;for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives()){t0+=p.getIndices().getCount()/3;weldPrimitive(p);simplifyPrimitive(p,{simplifier:MeshoptSimplifier,ratio:0.3,error:0.04,lockBorder:false});t+=p.getIndices().getCount()/3;}
 await d.transform(prune({keepAttributes:true,keepLeaves:true}));
 d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
 const b=await io.writeBinary(d);const h=crypto.createHash('md5').update(b).digest('hex').slice(0,8);const n=f.replace(/-[0-9a-f]+\.glb$/,'')+'-'+h+'.glb';
 fs.writeFileSync(D+'lo/'+n,b);out[f]=n;tot+=b.length;console.log(f,t0,'->',t,(b.length/1024|0)+'KB');}
fs.writeFileSync('lo.json',JSON.stringify(out));console.log(tot/1024|0,'KB');
