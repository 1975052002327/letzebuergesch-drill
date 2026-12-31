import {env,pipeline} from './luxasr-runtime.mjs';
let engine=null,initializing=false;
const MODELS={small:{repo:'Valnivo-labs/whisper-small-lb-onnx',rev:'894847b4dea63a335188f1ee414585a047cc03f6'},base:{repo:'Valnivo-labs/whisper-base-lb-onnx',rev:'b42579ef4c55733d3c50c75d2c4f925165873403'},tiny:{repo:'Valnivo-labs/whisper-tiny-lb-onnx',rev:'fb450a1d19fdc015633e1efaf793bbd374abbf50'}};
env.allowLocalModels=false;
env.useFS=false;
env.useFSCache=false;
env.useBrowserCache=false;
env.backends.onnx.wasm.numThreads=1;
env.backends.onnx.wasm.proxy=false;
env.backends.onnx.wasm.wasmPaths=new URL('./',import.meta.url).href;
self.onmessage=async({data})=>{
 const id=data.id;
 try{
  if(data.kind==='init'){
   if(initializing)throw Error('Already initializing');
   initializing=true;
   const {repo,rev}=MODELS[data.model]||MODELS.base;
   if(!engine){
    try{env.customCache=await caches.open('letz-drill-pilot-luxasr-v02');env.useCustomCache=true}catch{env.useCustomCache=false;}
    engine=await pipeline('automatic-speech-recognition',repo,{
      revision:rev,device:'wasm',dtype:'q8',
      progress_callback:p=>{
       if(['initiate','progress','done'].includes(p.status))self.postMessage({kind:'progress',file:p.file,status:p.status,loaded:p.loaded,total:p.total});
      }
    });
   }
   initializing=false;
   postMessage({id,kind:'ready',model:repo});
  }else if(data.kind==='transcribe'||data.kind==='timed-transcribe'||data.kind==='word-timed-transcribe'){
   if(!engine)throw Error('LuxASR is not ready');
   const a=new Float32Array(data.samples);
   // No expected sentence, no prompt or forced text passed into ASR.
   const output=await engine(a,{language:'luxembourgish',task:'transcribe',max_new_tokens:data.kind!=='transcribe'?128:64,do_sample:false,return_timestamps:data.kind==='word-timed-transcribe'?'word':data.kind==='timed-transcribe'});
   postMessage({id,kind:'result',text:String(output.text??'').trim(),chunks:data.kind!=='transcribe'?output.chunks||[]:undefined});
  }
 }catch(e){initializing=false;postMessage({id,kind:'error',message:String(e.message||e)});}
};
