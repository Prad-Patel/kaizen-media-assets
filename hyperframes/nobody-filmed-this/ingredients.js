// Takes Monday's tax film apart. Writes seq/ (not in git): node ingredients.js chase|wire|green <from> <to> [step]   |   node ingredients.js ad|ad2
// The tax film's own source is served with one extra line, so the wireframe and the green car are the real scene, not a drawing of it.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),[,,mode,a,b,c]=process.argv;
const T={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'},tax=path.join(__dirname,'../tax-missed'),out=path.join(__dirname,'seq',mode);fs.mkdirSync(out,{recursive:true});
const s=http.createServer((q,r)=>{const u=q.url.split('?')[0];let x;try{x=fs.readFileSync(path.join(tax,u))}catch{r.writeHead(404);return r.end()}
  if(u==='/film.js')x=x.toString().replace('crane: 19.05','crane: 23').replace('morph: 19.45','morph: 23.4').replace('head: 20.55','head: 24.5').replace('CAR = 21','CAR = 9')+'\nexport const parts=()=>({S,car,ground,shade,ribbon,T});';
  r.writeHead(200,{'content-type':T[path.extname(u)]||'application/octet-stream'});r.end(x)}).listen(0,async()=>{
const br=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
if(mode==='ad'||mode==='ad2'){ // ad2 is the same advert with one line changed: the price
  const p=await br.newPage({viewport:{width:540,height:960}});await p.addInitScript(()=>{window.__q=[];window.__now=0;window.requestAnimationFrame=f=>window.__q.push(f);performance.now=()=>window.__now;Date.now=()=>window.__now});let html=fs.readFileSync(__dirname+'/assets/bakery-ad.html','utf8');if(mode==='ad2')html=html.replace("text('£3.50', 0, 8, 150, CREAM)","text('£3.75', 0, 8, 150, CREAM)");const tmp=path.join(__dirname,'seq',mode+'.html');fs.writeFileSync(tmp,html);await p.goto('file://'+tmp);
  for(let i=0;i<(mode==='ad2'?190:270);i++){await p.evaluate(t=>{window.__now=t;const q=window.__q;window.__q=[];q.forEach(f=>f(t))},i/30*1000);await p.screenshot({path:`${out}/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:93})}}
else{const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});await p.goto(`http://localhost:${s.address().port}/index.html`);await p.waitForFunction('window.__ready',null,{timeout:120000});
  await p.addStyleTag({content:'#root>div{display:none!important}'});
  await p.evaluate(m=>{window.__film.frame.subs=m==='wire'?3:9;const{S,car,ground,shade,ribbon,T}=window.__film.parts();
    if(m==='green')car.traverse(o=>{if(o.material?.color?.getHexString()==='ff4d55')o.material.color.set('#22C98F')});
    if(m==='wire'){S.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)&&o!==ribbon&&o!==ground&&o!==shade){o.material.wireframe=true;o.castShadow=false;const u=car.getObjectById(o.id);if(u)o.material.color.set('#FF7A80')}});ribbon.material.wireframe=true;shade.visible=false;const set=()=>{ground.material.color.set('#07122A');S.background.set('#07122A');S.fog.color.set('#07122A')};S.onBeforeRender=set}},mode);
  for(let i=+a;i<+b;i+=+(c||1)){const f=`${out}/${String(i).padStart(3,'0')}.jpg`;if(fs.existsSync(f))continue;await p.evaluate(t=>window.__renderAt(t),18.55+i/45);await p.screenshot({path:f,type:'jpeg',quality:94})}}
await br.close();s.close()});
