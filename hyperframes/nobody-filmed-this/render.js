// node render.js stills 0,1.5,3 out.png [subs]   |   node render.js frames <dir> <from> <to> [step]   |   node render.js cover 0.78 out.jpg
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),cp=require('child_process');
const T={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'},[,,mode,a,b,c,d]=process.argv;
const s=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,x)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(x)})}).listen(0,async()=>{
const br=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await br.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});p.on('console',m=>/error|warn/i.test(m.type())&&!/GPU stall|swiftshader/i.test(m.text())&&console.log(m.text().slice(0,900)));
await p.goto(`http://localhost:${s.address().port}/index.html`);await p.waitForFunction('window.__ready',null,{timeout:120000});
const shot=async(t,f,q)=>{await p.evaluate(t=>window.__renderAt(t),t);await p.screenshot(f.endsWith('.png')?{path:f}:{path:f,type:'jpeg',quality:q||95})};
if(mode==='cover'){await p.addStyleTag({content:'#cap,#ui,#com,#cnt,#code,#rec,#n1{display:none!important}'});await p.evaluate(()=>{window.__film.frame.subs=40});await shot(+a,b,96)}else if(mode==='stills'){if(c)await p.evaluate(n=>{window.__film.frame.subs=n},+c);const ts=a.split(',').map(Number),t0=Date.now();const fs2=[];for(const t of ts){const f=`/tmp/_s${t}.jpg`;await shot(t,f);fs2.push(f)}console.log('ms/frame',Math.round((Date.now()-t0)/ts.length));cp.execFileSync('montage',[...fs2.flatMap((f,i)=>['-label',String(ts[i]),f]),'-tile','6x','-geometry','330x587+5+5','-pointsize','22',b])}
else{fs.mkdirSync(a,{recursive:true});for(let i=+b;i<+c;i+=+(d||1)){const f=`${a}/${String(i).padStart(4,'0')}.jpg`;if(!fs.existsSync(f))await shot(i/30,f,96)}}
await br.close();s.close()})
