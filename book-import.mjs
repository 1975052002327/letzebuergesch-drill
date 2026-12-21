// Coordinates only. Text is read locally from the permitted official PDF selected by the user.
export function extractRegion(items, height, region){
 const [,x0,y0,x1,y1]=region;
 const list=[];
 for(const a of items){
  if(!a.str?.trim()||!a.transform)continue;
  const x=a.transform[4],y=height-a.transform[5];
  if(x>=x0-1&&x<x1&&y>=y0&&y<y1)list.push({x,y,str:a.str});
 }
 list.sort((a,b)=>a.y-b.y||a.x-b.x); const rows=[];
 for(const item of list){let last=rows.at(-1);if(!last||Math.abs(last.y-item.y)>3){last={y:item.y,items:[]};rows.push(last)}last.items.push(item)}
 return rows.map(row=>row.items.sort((a,b)=>a.x-b.x).map(x=>x.str.trim()).join(' ').replace(/\s+/g,' ')).filter(Boolean).join('\n');
}
export async function extractTracks(pdf,tracks,onProgress=()=>{}){
 const extracted={}; const byPage=new Map();
 for(const t of tracks)for(const r of t.regions){const list=byPage.get(r[0])||[];list.push(r);byPage.set(r[0],list)}
 let count=0;const results=new Map();
 for(const [number,regions] of byPage){const page=await pdf.getPage(number);const content=await page.getTextContent();const height=page.view[3]-page.view[1];for(const region of regions)results.set(region,extractRegion(content.items,height,region));page.cleanup();onProgress(++count,byPage.size)}
 for(const t of tracks){const value=t.regions.map(r=>results.get(r)||'').filter(Boolean).join('\n');if(value.trim())extracted[t.id]=value.trim()}
 return extracted;
}
export async function readOfficialPdf(file,catalog,onProgress){
 if(file.size!==catalog.pdfBytes)throw Error('الملف ليس نسخة ديسمبر 2026 المحددة. اعتمد رابط الكتاب الموجود هنا.');
 const bytes=await file.arrayBuffer();const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(digest!==catalog.pdfSha256)throw Error('بصمة الملف مختلفة؛ لم يتم استخراج أي نص.');
 const pdfjs=await import('./pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdf.worker.min.mjs',import.meta.url).href;
 const task=pdfjs.getDocument({data:new Uint8Array(bytes),disableFontFace:true,useSystemFonts:false,isEvalSupported:false});
 try{const pdf=await task.promise;if(pdf.numPages!==catalog.pdfPages)throw Error('عدد صفحات الكتاب غير مطابق.');return await extractTracks(pdf,catalog.tracks,onProgress)}finally{await task.destroy()}
}
