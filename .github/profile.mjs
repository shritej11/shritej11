import {createHash} from 'node:crypto'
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
 save(id,44,`<rect x="2" y="2" width="156" height="40" rx="14" stroke="${color}" stroke-opacity=".22" fill="none"/>${txt(21,29,16,symbol,color,700)}${txt(52,28,14,label,'white',700)}`,160)
}
save('about',104,txt(28,32,18,'About me','white',700)+txt(28,60,15,'I’m a software developer and Computer Engineering graduate based in Pune.',muted)+txt(28,83,15,'I enjoy working across the stack, from designing APIs to building user interfaces.',muted))
const groups=[['Backend','java','spring','python','fastapi'],['Frontend','react','javascript','typescript','tailwindcss'],['Data','postgresql','mongodb','redis'],['Tools','git','docker','maven']]
const labels=['Java','Spring Boot','Python','FastAPI','React','JavaScript','TypeScript','Tailwind','PostgreSQL','MongoDB','Redis','Git','Docker','Maven']
const icons={}
await Promise.all(groups.flatMap(g=>g.slice(1)).map(async n=>{
 const res=await get(`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg`)
 icons[n]=Buffer.from(await res.arrayBuffer()).toString('base64')
}))
const icon=(n,x,y,s)=>`<image x="${x}" y="${y}" width="${s}" height="${s}" href="data:image/svg+xml;base64,${icons[n]}"/>`
let k=0
save('stack',244,groups.map(([title,...names],i)=>{
 let y=40+i*55
 return txt(28,y,16,title,violet,700)+names.map((n,j)=>icon(n,168+j*172,y-21,28)+txt(211+j*172,y,14,labels[k++])).join('')
}).join(''))
save('wave',64,`<style>@keyframes drift{to{transform:translateX(-430px)}}</style><g style="animation:drift 12s linear infinite">${[0,1,2].map(i=>`<path d="M0 ${23+i*8} ${ 'q107 -32 215 0 t215 0 '.repeat(3)}" stroke="url(#line)" stroke-width="3" opacity="${1-i*.3}" fill="none"/>`).join('')}</g>`)

function glow(height, radius, delay) {
  return `<defs>
    <clipPath id="panel"><rect x="1" y="1" width="858" height="${height-2}" rx="${radius}"/></clipPath>
    <radialGradient id="iris"><stop stop-color="#863dff" stop-opacity=".68"/><stop offset="1" stop-color="#5222ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="azure"><stop stop-color="#197cff" stop-opacity=".6"/><stop offset="1" stop-color="#274eff" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    @keyframes violetDrift {to {transform:translate(495px,-14px)}}
    @keyframes blueDrift {to {transform:translate(-430px,10px)}}
    @media (prefers-reduced-motion:no-preference) {
      .iris {animation:violetDrift 4s ease-in-out -${delay}s infinite alternate}
      .azure {animation:blueDrift 5s ease-in-out -${delay+2}s infinite alternate}
    }
  </style>
  <g clip-path="url(#panel)">
    <ellipse class="iris" cx="82" cy="${height+12}" rx="360" ry="${height*.85}" fill="url(#iris)"/>
    <ellipse class="azure" cx="760" cy="-10" rx="324" ry="${height*.84}" fill="url(#azure)"/>
    <ellipse class="azure" cx="815" cy="${height+18}" rx="270" ry="${height*.6}" fill="url(#iris)" opacity=".6"/>
  </g>`
}
for (const [name,delay] of [['hero',0],['about',4],['stack',8]]) {
  const path=dir+name+'.svg'
  const svg=fs.readFileSync(path,'utf8')
  const height=Number(svg.match(/viewBox="0 0 860 (\d+)"/)[1])
  const background=name==='hero' ? /<path [^>]*fill="#08080c"[^>]*\/>/ : /<rect [^>]*fill="url\(#bg\)"[^>]*\/>/
  if (!background.test(svg)) throw Error('Missing panel background in '+name)
  const animated=svg.replace(background,match=>match+glow(height,name==='hero'?19:15,delay))
  const version=createHash('sha256').update(animated).digest('hex').slice(0,10)
  const published=dir+name+'-'+version+'.svg'
  fs.writeFileSync(published,animated)
  fs.writeFileSync('README.md',fs.readFileSync('README.md','utf8').replace(path,published))
  fs.unlinkSync(path)
}
