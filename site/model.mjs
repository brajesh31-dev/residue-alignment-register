export const initial={m:4,a:1,n:6,b:3};
export const presets=[initial,{m:4,a:0,n:6,b:1},{m:5,a:2,n:7,b:3},
 {m:9,a:8,n:9,b:8},{m:2,a:0,n:2,b:0},{m:8,a:7,n:9,b:8}];
const bounded=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
export function valid(s){
 return !!s&&bounded(s.m,2,9)&&bounded(s.n,2,9)&&
  bounded(s.a,0,s.m-1)&&bounded(s.b,0,s.n-1);
}
export function inspect(s){
 if(!valid(s))return null;
 let u=s.m,v=s.n;
 while(v){const t=u%v;u=v;v=t;}
 const gcd=u,period=s.m*s.n/gcd,trackA=[],trackB=[];
 for(let x=s.a;x<period;x+=s.m)trackA.push(x);
 for(let x=s.b;x<period;x+=s.n)trackB.push(x);
 const common=trackA.filter(x=>trackB.includes(x));
 return {gcd,period,trackA,trackB,common,compatible:(s.a-s.b)%gcd===0};
}
export const equal=(a,b)=>!!a&&!!b&&["m","a","n","b"].every(k=>a[k]===b[k]);
export function commit(applied,draft,history){
 if(!valid(draft)||equal(applied,draft))return {applied,history};
 return {applied:{...draft},history:[...history,{...applied}].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:{...history.at(-1)},history:history.slice(0,-1)};
}
export const markerX=(x,period)=>20+280*x/(period-1);
