// Proposals from the bundled CC0 lexicon, not acoustically validated.
// Never change stored card text, audio boundaries or previous IPA activation.
import {lookup,key} from './book-language.mjs';
import {makeBookTarget} from './book-target.mjs';
const pieces={
 'véierzeng':['véierzéng'],
 'joreszäiten':['joreszäit','@plural-en'],
 "d'fréijoer":["d'",'fréijoer'],
 'zweehonnert':['zwee','honnert'],
 'zweehonnertfofzeg':['zwee','honnert','fofzeg'],
 'fënnefhonnert':['fënnef','honnert'],
 'siwenhonnertfofzeg':['siwen','honnert','fofzeg'],
 'zéngdausend':['zéng','dausend'],
 'honnertdausend':['honnert','dausend']
};
export function chapter2Proposal(c,lex,pilot){
 if(![2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24].includes(c.chapter)||c.ipa||!lex)return c;
 const words=c.text.split(/\s+/u),items=words.map(w=>{
  const direct=lookup(w,lex,pilot).ipa;if(direct)return direct;
  const parts=pieces[key(w)];if(!parts)return null;
  const ps=parts.map(x=>x==='@plural-en'?'ən':lookup(x,lex,pilot).ipa);
  return ps.every(Boolean)?ps.join(''):null;
 });
 if(!items.every(Boolean))return c;
 const ipa=items.join(' ');
 try{makeBookTarget(c.text,ipa,pilot,lex.phones)}catch{return c}
 return {...c,reviewV13:{...c.reviewV13,trialIPA:ipa},ipaProposalSource:'اقتراح من مفردات القاموس وتصريفها/تركيبها؛ يحتاج مراجعة سمعية وفرزًا محليًا'};
}
