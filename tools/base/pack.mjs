// compress the base set: WebP textures + meshopt, node pivots untouched. usage: node pack.mjs IN_DIR ASSETS_MODELS_DIR
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions';
import {weld,dedup,textureCompress} from '@gltf-transform/functions';import {MeshoptDecoder,MeshoptEncoder} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';import crypto from 'crypto';
await MeshoptEncoder.ready;await MeshoptDecoder.ready;const [I,O]=process.argv.slice(2);const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
fs.rmSync(O+'/base',{recursive:true,force:true});fs.mkdirSync(O+'/base',{recursive:true});const map={};let t=0;
for(const f of fs.readdirSync(I).filter(f=>f.endsWith('.glb'))){const d=await io.read(I+'/'+f);await d.transform(weld(),dedup(),textureCompress({encoder:sharp,targetFormat:'webp',quality:86}));
 d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});const b=await io.writeBinary(d);const h=crypto.createHash('md5').update(b).digest('hex').slice(0,8),k=f.slice(0,-4);fs.writeFileSync(`${O}/base/${k}-${h}.glb`,b);map[k]=`${k}-${h}.glb`;t+=b.length;}
fs.writeFileSync(I+'/map.json',JSON.stringify(map));console.log(Object.keys(map).length,'files',t/1024|0,'KB');
