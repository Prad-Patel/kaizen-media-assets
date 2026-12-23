// isometric counter stand: side profile (depth y, height z) extruded across width x
const {chromium}=require('playwright');
const W=90,prof=[[0,0],[0,34],[10,34],[14,20],[110,64],[110,0]];
const k=4.6,c=Math.cos(Math.PI/6),s=0.5,ox=330,oy=690;
const P=(x,y,z)=>[ox+(x*c+y*c)*k-0, oy+(x*s-y*s)*k-z*k];
const poly=(pts,f)=>`<polygon points="${pts.map(p=>P(...p).map(v=>v.toFixed(1)).join()).join(' ')}" fill="${f}" stroke="#0A1628" stroke-width="5" stroke-linejoin="round"/>`;
let g='';
// top faces, back to front, then the near side and the front
const q=(a,b,f)=>poly([[0,...a],[W,...a],[W,...b],[0,...b]],f);
g+=q(prof[3],prof[4],'#7BE7CB')+q(prof[2],prof[3],'#2BB78F')+q(prof[1],prof[2],'#A5F0DC')+q(prof[0],prof[1],'#34D3A6');
g+=poly(prof.map(([y,z])=>[W,y,z]),'#22A884');
// cable slot at the back of the sloping face
const z=y=>20+(y-14)*44/96;g+=poly([[38,92,z(92)],[52,92,z(92)],[52,110,64],[38,110,64]],'#0F6F59');
const line=(a,b,t,dx,dy)=>{const [x1,y1]=P(...a),[x2,y2]=P(...b);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2E7CF6" stroke-width="5" marker-start="url(#a)" marker-end="url(#a)"/><text x="${(x1+x2)/2+dx}" y="${(y1+y2)/2+dy}" text-anchor="middle">${t}</text>`};
g+=line([0,-16,0],[W,-16,0],'90 mm',-70,45)+line([W+16,0,0],[W+16,110,0],'110 mm',80,45)+line([W+10,122,0],[W+10,122,64],'64 mm',90,10);
let grid='';for(let i=0;i<=1400;i+=50)grid+=`<path d="M${i} 0V950M0 ${i}H1400" stroke="#DCE6F5" stroke-width="2"/>`;
const html=`<style>@font-face{font-family:I;src:url(data:font/woff2;base64,${require('fs').readFileSync('engine/fonts/inter-latin-600-normal.woff2').toString('base64')})}body{margin:0}text{font:600 40px I;fill:#0A1628}</style><svg width="1400" height="950"><defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4"><circle cx="5" cy="5" r="5" fill="#2E7CF6"/></marker></defs><rect width="1400" height="950" fill="#F6F9FE"/>${grid}${g}</svg>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:950}});await p.setContent(html);await p.waitForTimeout(300);await p.screenshot({path:process.argv[2]});await b.close()})();
