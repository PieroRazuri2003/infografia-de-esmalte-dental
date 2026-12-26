// uso: node shot.js [salida.png] [escala] [pagina.html]
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:+(process.argv[3]||1),viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/'+(process.argv[4]||'index.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
console.log(await p.evaluate(()=>JSON.stringify({f:[...document.fonts].map(f=>f.family+f.status),r:['h1','h1 span','p','small','#num','#tooth','#smile','#stars'].filter(s=>document.querySelector(s)).map(s=>{const e=document.querySelector(s);let r=e.getBoundingClientRect();if(e.children.length&&s=='h1'){const g=document.createRange();g.selectNodeContents(e);r=g.getBoundingClientRect()}return [s,r.left,r.top,r.right,r.bottom].map(v=>v.toFixed?Math.round(v):v).join(' ')})},null,1)));
await p.screenshot({path:process.argv[2]||'out.png'});await b.close()})()
