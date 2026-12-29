const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/residue-alignment-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#graph .track-a"));
  const marks=(id,type)=>p.locator("#"+id+" ."+type).evaluateAll(els=>
   els.map(el=>Number(el.getAttribute("data-value"))));
  const pos=(id,type,attr)=>p.locator("#"+id+" ."+type).first().getAttribute(attr);
  assert.deepEqual(await marks("graph","track-a"),[1,5,9]);
  assert.deepEqual(await marks("graph","track-b"),[3,9]);
  assert.deepEqual(await marks("graph","common"),[9]);
  assert.ok(Math.abs(Number(await pos("graph","common","x1"))-(20+280*9/11))<1e-9);
  assert.equal(await read("applied-receipt"),"period 12 · gcd 2 · alignments 1 · first 9");
  assert.deepEqual(await p.locator("#rows tr").last().locator("td").allTextContents(),["9"]);
  await click("preset-1");
  assert.equal(await read("draft-receipt"),"period 12 · gcd 2 · alignments 0 · first none");
  assert.deepEqual(await marks("graph","common"),[9]);await click("apply");
  assert.equal(await read("history"),"1");assert.deepEqual(await marks("graph","common"),[]);
  await click("undo");assert.deepEqual(await marks("graph","common"),[9]);
  await click("preset-2");await click("apply");
  assert.equal(await read("applied-receipt"),"period 35 · gcd 1 · alignments 1 · first 17");
  assert.equal(Number(await pos("graph","common","x1")),160);
  await p.locator("#a").focus();await p.keyboard.press("ArrowUp");
  assert.equal(await value("a"),"3");assert.deepEqual(await marks("graph","common"),[17]);
  await p.locator("#m").fill("2");
  assert.equal(await p.locator("#a").getAttribute("max"),"1");
  assert.equal(await read("draft-receipt"),"Invalid draft");assert.ok(await p.locator("#apply").isDisabled());
  await click("preset-3");await click("apply");assert.deepEqual(await marks("graph","common"),[8]);
  assert.equal(Number(await pos("graph","common","x1")),300);
  await click("preset-4");await click("apply");assert.deepEqual(await marks("graph","common"),[0]);
  assert.equal(Number(await pos("graph","common","x1")),20);
  await click("preset-5");await click("apply");
  assert.equal(await read("applied-receipt"),"period 72 · gcd 1 · alignments 1 · first 71");
  assert.equal(Number(await pos("graph","common","x1")),300);
  await click("reset");assert.equal(await read("history"),"0");
  assert.deepEqual(await marks("graph","common"),[9]);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
