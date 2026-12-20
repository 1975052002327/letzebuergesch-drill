// Orthographic comparison (case, punctuation and apostrophe style ignored; accents retained).
// This is an ASR hypothesis, not a proof of a learner's mistake.
export function tokens(text){
 return String(text??'').normalize('NFC').toLocaleLowerCase('lb')
 .replace(/[’‘ʼ]/g,"'").match(/[\p{L}\p{M}\p{N}]+(?:'[\p{L}\p{M}\p{N}]+)*'?/gu)||[];
}
export function compareWords(expected,recognized){
 const a=tokens(expected),b=tokens(recognized),m=a.length,n=b.length;
 const d=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=0;i<=m;i++)d[i][0]=i;for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 const ops=[];let i=m,j=n;
 while(i||j){
  if(i&&j&&a[i-1]===b[j-1]&&d[i][j]===d[i-1][j-1]){ops.push({type:'match',expected:a[--i],recognized:b[--j],index:i});}
  else if(i&&j&&d[i][j]===d[i-1][j-1]+1){ops.push({type:'substitution',expected:a[--i],recognized:b[--j],index:i});}
  else if(i&&d[i][j]===d[i-1][j]+1){ops.push({type:'missing',expected:a[--i],index:i});}
  else {ops.push({type:'extra',recognized:b[--j],index:i});}
 }
 ops.reverse();
 return {expectedWords:m,recognizedWords:n,matched:ops.filter(o=>o.type==='match').length,edits:d[m][n],exact:d[m][n]===0,ops};
}
