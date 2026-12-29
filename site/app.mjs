import {initial,presets,valid,inspect,markerX,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function draw(id,r){
 const svg=$(id);svg.replaceChildren();
 for(const y of [40,90])svg.append(node("line",{x1:20,x2:300,y1:y,y2:y,class:"axis"}));
 if(!r)return;
 for(const x of r.common){
  const p=markerX(x,r.period);
  svg.append(node("line",{x1:p,x2:p,y1:25,y2:105,class:"common","data-value":x}));
 }
 for(const x of r.trackA){
  svg.append(node("circle",{cx:markerX(x,r.period),cy:40,r:4,class:"track-a","data-value":x}));
 }
 for(const x of r.trackB){
  svg.append(node("rect",{x:markerX(x,r.period)-4,y:86,width:8,height:8,
   class:"track-b","data-value":x}));
 }
 for(const [x,s] of [[20,"0"],[300,r.period-1]]){
  const t=node("text",{x,y:125,"text-anchor":x===20?"start":"end"});t.textContent=s;svg.append(t);
 }
}
const receipt=r=>"period "+r.period+" · gcd "+r.gcd+" · alignments "+r.common.length+
 " · first "+(r.common[0]??"none");
function table(r){
 $("rows").replaceChildren();
 for(const [name,values] of [["A",r.trackA],["B",r.trackB],["Common",r.common]]){
  const tr=document.createElement("tr");
  const th=document.createElement("th");th.scope="row";th.textContent=name;
  const td=document.createElement("td");td.textContent=values.join(", ")||"None";
  tr.append(th,td);$("rows").append(tr);
 }
}
function sync(){for(const k of ["m","a","n","b"])$(k).value=String(draft[k]);}
function refresh(message){
 const a=inspect(applied);draw("graph",a);table(a);text("applied-receipt",receipt(a));
 for(const [k,v] of [["m","a"],["n","b"]]){
  if(Number.isInteger(draft[k])&&draft[k]>=2&&draft[k]<=9)$(v).max=String(draft[k]-1);
  else $(v).max="8";
 }
 const d=inspect(draft);draw("draft-graph",d);
 if(d){
  text("draft-receipt",receipt(d));$("apply").disabled=equal(applied,draft);
  text("status",message);
 }else{
  text("draft-receipt","Invalid draft");$("apply").disabled=true;
  text("status","Use moduli 2–9 and remainders in bounds");
 }
 $("undo").disabled=!history.length;text("history",history.length);
}
for(const k of ["m","a","n","b"]){
 $(k).addEventListener("input",()=>{
  draft[k]=$(k).value===""?NaN:Number($(k).value);refresh("Draft changed");
 });
}
const labels=["Shared divisor","No overlap","Coprime","Equal moduli","Zero","Last mark"];
presets.forEach((s,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=labels[i];
 b.addEventListener("click",()=>{draft={...s};sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
