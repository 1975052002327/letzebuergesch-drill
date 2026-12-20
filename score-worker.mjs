import {createScorer} from './pronunciada.mjs';
let engine;
const MODEL='https://huggingface.co/spaces/kimitonatsu/pronunciada/resolve/main/models/model.onnx';
const DIGEST='b1daf6225cd93a792c7ea2b7159eb8fed11945a38a0af4deaabea06884228308';
const CACHE='letz-drill-pilot-ipa-model-v01';
const status=(stage,loaded,total)=>postMessage({kind:'progress',stage,loaded,total});
async function valid(bytes){
  if(bytes.byteLength!==52323977)return false;
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  return [...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')===DIGEST;
}
async function model(){
  let cache;try{cache=await caches.open(CACHE)}catch{}
  const hit=await cache?.match(MODEL);
  if(hit){const b=await hit.arrayBuffer();if(await valid(b)){status('cached',b.byteLength,b.byteLength);return new Uint8Array(b)}await cache.delete(MODEL)}
  const response=await fetch(MODEL,{mode:'cors',credentials:'omit'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const bytes=new Uint8Array(52323977);const reader=response.body.getReader();let loaded=0;
  while(true){const {done,value}=await reader.read();if(done)break;if(loaded+value.length>bytes.length)throw Error('Unexpected model length');bytes.set(value,loaded);loaded+=value.length;status('download',loaded,bytes.length)}
  if(loaded!==bytes.length||!await valid(bytes))throw Error('Unexpected model checksum');
  try{await cache?.put(MODEL,new Response(bytes))}catch{}
  return bytes;
}
self.onmessage=async({data})=>{
  const id=data.id;
  try{
    if(data.kind==='init'){
      if(!engine){const m=await model();status('initializing');const response=await fetch('./pronunciada-ipa.bin');if(!response.ok)throw Error('IPA bundle not found');const bundle=new Uint8Array(await response.arrayBuffer());engine=await createScorer({lang:'ipa',threads:1,model:m,bundle});if(engine.language!=='ipa'){engine.free();engine=null;throw Error('Wrong language')}}
      postMessage({id,kind:'ready',language:engine.language});
    } else if(data.kind==='score'){
      if(!engine)throw Error('Engine not ready');
      const result=engine.score(new Float32Array(data.samples),data.target,0.5);
      if(!Number.isFinite(result.prob))throw Error('Invalid score');
      postMessage({id,kind:'result',result});
    }
  }catch(e){postMessage({id,kind:'error',message:String(e.message||e)})}
};
