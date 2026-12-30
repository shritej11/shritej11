import fs from 'node:fs'
const dir = '.github/assets/'
const violet='#bba4ff', blue='#69dcff', pink='#ff9ccc', muted='#c2c6df'
const txt=(x,y,s,v,c='white',w=500)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-weight="${w}">${v}</text>`
const defs=`<defs><linearGradient id="bg" x2="1" y2=".45"><stop stop-color="#0c0d1b"/><stop offset="1" stop-color="#1c1639"/></linearGradient><linearGradient id="line"><stop stop-color="#9454ff"/><stop offset="1" stop-color="#32cdff"/></linearGradient></defs>`
function save(name,h,body,w=860){
 fs.writeFileSync(dir+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, sans-serif">${defs}<style>@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${name==='wave'?'':`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16" fill="url(#bg)" stroke="#393052"/>`}${body}</svg>`)
}
async function get(url,headers={}){
 const r=await fetch(url,{headers,signal:AbortSignal.timeout(20000)})
 if(!r.ok) throw Error(url+' '+r.status)
 return r
}
const md=fs.readFileSync('README.md','utf8')
const file=md.match(/readme-aura-component-0-\w+.svg/)[0]
const roles=['Backend Developer','Full Stack Developer','Java Developer']
const typing=roles.map((r,i)=>`<g opacity="${i?0:1}" style="animation:show 12s ${4*i}s infinite"><g style="animation:type 4s steps(${r.length}) infinite;transform-box:fill-box" fill="${blue}" font-size="21" font-family="monospace"><text x="206" y="109">${r}</text></g></g>`).join('')
const hero=fs.readFileSync(dir+file,'utf8').replace(/<\/svg>\s*$/,`<defs><pattern id="mesh" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H28" stroke="#ac95ff" opacity=".2" fill="none"/></pattern></defs><rect x="565" y="2" width="291" height="196" rx="14" fill="url(#mesh)"/><style>@keyframes show{0%,33.32%{opacity:1}33.34%,100%{opacity:0}}@keyframes type{0%,100%{clip-path:inset(0 100% 0 0) fill-box}30%,82%{clip-path:inset(0 0 0 0) fill-box}}@media(prefers-reduced-motion:reduce){g{animation:none!important}}</style>${typing}<g font-family="monospace">${txt(628,106,38,'&lt; SD /&gt;',violet,700)}</g></svg>`)
fs.writeFileSync(dir+'hero.svg',hero)
fs.writeFileSync('README.md',md.replace(file,'hero.svg').replace('readme-aura-component-0','Shritej Dhere | Backend, full-stack and Java developer'))
fs.unlinkSync(dir+file)
for(const [id,label,symbol,color] of [['linkedin','LinkedIn','in',blue],['email','Email','&#64;',pink],['code','LeetCode','&lt;/&gt;','#ffbc66'],['resume','Resume','↓',violet]]){
 save(id,52,`<rect x="2" y="2" width="178" height="48" rx="14" stroke="${color}" stroke-opacity=".55" fill="none"/>${txt(24,33,19,symbol,color,700)}${txt(66,33,18,label,'white',700)}`,182)
}
save('about',160,`<g font-family="monospace">${['#fb7995','#ffce71','#63edbb'].map((c,i)=>`<circle cx="${28+i*19}" cy="24" r="5" fill="${c}"/>`).join('')}${txt(94,30,16,'shritej@pune ~',muted)}${txt(26,70,21,'$ whoami',blue,700)}${txt(26,104,20,'Computer Engineering graduate based in Pune, India.')}${txt(26,134,20,'I build APIs and full-stack apps for payments and trading.',muted)}</g>`)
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
 return txt(28,y,20,title,violet,700)+names.map((n,j)=>icon(n,168+j*172,y-26,34)+txt(211+j*172,y,17,labels[k++])).join('')
}).join(''))
const cards=[
 ['bank','BankReconcile','Matches bank statements with gateway payments in O(n + m) expected time.','Repeat uploads skip duplicates. 50+ tests cover matching, sign-in and imports.',violet,['java','spring','postgresql','docker']],
 ['trade','NeuroTrade AI','Combines LSTM forecasts with FinBERT sentiment for 15 NSE stocks.','I backtested four strategies against two years of market data.',blue,['python','fastapi','react','postgresql']],
 ['food','Food Ordering App','Customers can follow live menu changes, edit their cart and track orders.','The React interface keeps cart totals in sync as quantities change.',pink,['react','javascript','tailwindcss']]
]
cards.forEach(([id,title,a,b,c,tech],i)=>save(id,153,
 `<rect x="1" y="27" width="5" height="99" rx="2" fill="${c}"/>`+txt(27,49,19,'0'+(i+1),c,700)+txt(69,50,29,title,'white',700)+tech.map((n,j)=>icon(n,610+j*43,24,29)).join('')+txt(806,51,29,'↗',c)+txt(28,94,20,a)+txt(28,126,19,b,muted)))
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
