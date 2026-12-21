import {extraPhoneInventory} from './book-phones.mjs';
// Build a small verified target only from the same IPA inventory already used by the pilot.
const clean=x=>String(x).normalize('NFC').replace(/[ˈˌ.]/g,'').replace(/:/g,'ː').replace(/ɡ/g,'g');
const normalizeWord=x=>x.toLocaleLowerCase('lb').replace(/^[\p{P}]+|[\p{P}]+$/gu,'');
export function makeBookTarget(text,ipa,pilot,extraPhones={}){
 text=String(text).trim(); const words=[...text.matchAll(/\S+/gu)], ipawords=String(ipa).trim().split(/\s+/u);
 if(!text||words.length>20||text.length>220)throw Error('اختر جملة قصيرة لا تتجاوز 20 كلمة.');
 if(words.length!==ipawords.length)throw Error('يجب أن يفصل فراغ واحد بين نطق كل كلمة في IPA، مثل عدد كلمات الجملة.');
 const inventory=new Map(Object.entries({...extraPhoneInventory,...extraPhones}));for(const l of pilot)for(const w of l.target.words)for(const s of w.syllables)for(const p of s.phones){inventory.set(clean(p.ipa),p)}
 const symbols=[...inventory.keys()].filter(Boolean).sort((a,b)=>b.length-a.length);
 const result=words.map((match,i)=>{const label=match[0];let raw=clean(ipawords[i]);const phones=[];while(raw){const symbol=symbols.find(p=>raw.startsWith(p));if(!symbol)throw Error('رمز IPA غير مدعوم في النسخة الحالية: '+raw);const original=inventory.get(symbol);phones.push({...original,alts:[]});raw=raw.slice(symbol.length)}if(!phones.length)throw Error('لا يوجد نطق للكلمة '+label);return {text:label,char_span:[match.index,match.index+label.length],syllables:[{text:'',stress:null,tone:null,tone_lexical:null,tone_alts:[],phones}],alternatives:[],uncertain:false,oov:false}});
 return {format:'pronunciada-target',version:1,lang:'ipa',text,warnings:[],words:result};
}
export function suggestIPA(text,pilot){
 const dictionary=new Map();for(const l of pilot)for(const w of l.target.words){let k=normalizeWord(w.text),v=w.syllables.flatMap(s=>s.phones).map(p=>p.ipa).join('');if(!dictionary.has(k))dictionary.set(k,new Set());dictionary.get(k).add(v)}
 const words=String(text).trim().split(/\s+/u);const values=words.map(w=>{const s=dictionary.get(normalizeWord(w));return s?.size===1?[...s][0]:null});return values.every(Boolean)?values.join(' '):null;
}
