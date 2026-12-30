import fs from 'node:fs'
const dir = '.github/assets/'
import opentype from 'opentype.js'
const fonts = {}
for (const weight of [400,700]) {
  fonts[weight] = opentype.loadSync(`.github/node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`)
}
const violet='#b3a6ff', blue='#7eb8ff', pink='#e8c8ff', muted='#aaaabe'
function txt(x,y,size,value,color='white',weight=400) {
  const font = fonts[weight]
  const text = String(value).replace('&#64;','@').replace('&lt;/&gt;','</>')
  if (text==='↗' || text==='↓' || text==='</>') {
    const d = {'↗':'M2 16L16 2M3 2H16V15','↓':'M9 0V14M3 8L9 14L15 8M1 18H17','</>':'M5 4L0 9L5 14M15 4L20 9L15 14M12 1L8 17'}[text]
    return `<path transform="translate(${x} ${y-16})" d="${d}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`
  }
  const path = font.getPath(text,x,y,size,{features:{liga:false,rlig:false}})
  if (path.getBoundingBox().x2>846) throw Error('Text overflow '+text)
  return `<path fill="${color}" d="${path.toPathData(2)}"/>`
}
const defs=`<defs><linearGradient id="bg" x2="1" y2=".45"><stop stop-color="#08080c"/><stop offset="1" stop-color="#0d0c15"/></linearGradient><linearGradient id="line"><stop stop-color="#9454ff"/><stop offset="1" stop-color="#32cdff"/></linearGradient></defs>`
function save(name,h,body,w=860){
 fs.writeFileSync(dir+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}<style>@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${name==='wave'?'':`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16" fill="url(#bg)" stroke="#29233b"/>`}${body}</svg>`)
}
async function get(url,headers={}){
 const r=await fetch(url,{headers,signal:AbortSignal.timeout(20000)})
 if(!r.ok) throw Error(url+' '+r.status)
 return r
}
const md=fs.readFileSync('README.md','utf8')
const file=md.match(/readme-aura-component-0-\w+.svg/)[0]
fs.renameSync(dir+file,dir+'hero.svg')
fs.writeFileSync('README.md',md.replace(file,'hero.svg').replace('readme-aura-component-0','Shritej Dhere | Backend, full-stack and Java developer'))

for(const [id,label,symbol,color] of [['linkedin','LinkedIn','in',blue],['email','Email','&#64;',pink],['code','LeetCode','&lt;/&gt;','#ffbc66'],['resume','Resume','↓',violet]]){
 save(id,52,`<rect x="2" y="2" width="178" height="48" rx="14" stroke="${color}" stroke-opacity=".22" fill="none"/>${txt(24,33,18,symbol,color,700)}${txt(61,32,16,label,'white',700)}`,182)
}
save('about',120,txt(28,37,21,'About me','white',700)+txt(28,71,17,'I’m a Computer Engineering graduate in Pune. I build APIs and full-stack apps',muted)+txt(28,96,17,'that reconcile payments, track trades and keep account balances in sync.',muted))
const groups=[['Backend','java','spring','python','fastapi'],['Frontend','react','javascript','typescript','tailwindcss'],['Data','postgresql','mongodb','redis'],['Tools','git','docker','maven']]
const labels=['Java','Spring Boot','Python','FastAPI','React','JavaScript','TypeScript','Tailwind','PostgreSQL','MongoDB','Redis','Git','Docker','Maven']
const icons={}
await Promise.all(groups.flatMap(g=>g.slice(1)).map(async n=>{
 const res=await get(`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg`)
 icons[n]=Buffer.from(await res.arrayBuffer()).toString('base64')
}))
const icon=(n,x,y,s)=>`<image x="${x}" y="${y}" width="${s}" height="${s}" href="data:image/svg+xml;base64,${icons[n]}"/>`
let k=0
save('stack',292,groups.map(([title,...names],i)=>{
 let y=46+i*67
 return txt(28,y,18,title,violet,700)+names.map((n,j)=>icon(n,168+j*172,y-26,34)+txt(211+j*172,y,15,labels[k++])).join('')
}).join(''))
const cards=[
 ['bank','BankReconcile','Matches bank statements with gateway payments in O(n + m) expected time.','Repeat uploads skip duplicates. 50+ tests cover matching, sign-in and imports.',violet,['java','spring','postgresql','docker']],
 ['trade','NeuroTrade AI','Combines LSTM forecasts with FinBERT sentiment for 15 NSE stocks.','I backtested four strategies against two years of market data.',blue,['python','fastapi','react','postgresql']],
 ['food','Food Ordering App','Customers can follow live menu changes, edit their cart and track orders.','The React interface keeps cart totals in sync as quantities change.',pink,['react','javascript','tailwindcss']]
]
cards.forEach(([id,title,a,b,c,tech],i)=>save(id,153,
 `<rect x="1" y="27" width="5" height="99" rx="2" fill="${c}"/>`+txt(27,49,19,'0'+(i+1),c,700)+txt(69,50,25,title,'white',700)+tech.map((n,j)=>icon(n,610+j*43,24,29)).join('')+txt(806,51,29,'↗',c)+txt(28,94,18,a)+txt(28,124,17,b,muted)))
save('wave',64,`<style>@keyframes drift{to{transform:translateX(-430px)}}</style><g style="animation:drift 12s linear infinite">${[0,1,2].map(i=>`<path d="M0 ${23+i*8} ${ 'q107 -32 215 0 t215 0 '.repeat(3)}" stroke="url(#line)" stroke-width="3" opacity="${1-i*.3}" fill="none"/>`).join('')}</g>`)

const repos=await (await get('https://api.github.com/users/shritej11/repos?per_page=100')).json()
const langs={}
for(const repo of repos.filter(r=>!r.fork && r.name!=='shritej11')){
 for(const [name,size] of Object.entries(await (await get(repo.languages_url)).json())) langs[name]=(langs[name]||0)+size
}
const html=await (await get('https://github.com/users/shritej11/contributions')).text()
const days=[...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)].sort((a,b)=>a[1].localeCompare(b[1]))
const total=[...html.matchAll(/>([\d,]+) contributions? on /gi)].reduce((n,m)=>n+Number(m[1].replace(',','')),0)
if(days.length<350 || !Object.keys(langs).length)throw Error('Incomplete GitHub data')
const top=Object.entries(langs).sort((a,b)=>b[1]-a[1]).slice(0,3)
const sum=Object.values(langs).reduce((a,b)=>a+b)
let body=txt(30,43,20,'Public repositories',muted)+txt(30,91,37,repos.length,blue,700)+txt(260,43,20,'Active days',muted)+txt(260,91,37,days.filter(d=>+d[2]).length,violet,700)
body+=txt(472,36,18,'Top languages by code size',muted)
top.forEach(([name,n],i)=>{body+=txt(472,61+i*22,17,name)+txt(731,61+i*22,17,(100*n/sum).toFixed(1)+'%',blue)})
body+=txt(30,158,21,total+' contributions in the last year','white',700)
const colors=['#292746','#45388b','#7955dc','#ac87ff','#64dfff']
const route=[]
days.forEach((d,i)=>{
 const x=32+15*Math.floor(i/7),y=184+i%7*15
 body+=`<rect x="${x}" y="${y}" width="12" height="12" rx="3" fill="${colors[d[2]]}"/>`
 if(+d[2])route.push([x+6,y+6])
})
if(route.length>1){
 const path='M38 190 L'+route.map(p=>p.join(' ')).join(' L')+' L818 280'
 body+=`<style>@keyframes crawl{to{stroke-dashoffset:-1000}}</style><path d="${path}" fill="none" pathLength="1000" stroke="#77ffdc" stroke-width="8" stroke-linecap="round" stroke-dasharray="18 982" style="animation:crawl 20s linear infinite"/>`
}
save('activity',310,body)
console.log(total,top,days.length)
