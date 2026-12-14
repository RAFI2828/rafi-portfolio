
const tpl=document.querySelector('template').content,projects=[...tpl.querySelectorAll('details')],menu=document.querySelector('#list'),main=document.querySelector('main'),links=document.querySelectorAll('header a'),panels=[],reduce=matchMedia('(prefers-reduced-motion: reduce)')
const profile=document.getElementById('profile')
profile.append(tpl.querySelector('#about').cloneNode(true))
profile.querySelector('h2').textContent='Rafi Shaik'
profile.onclick=e=>{if(e.target===profile)profile.close()}
let page=-1,progress=0,H,tx=0,ty=0,x=0,y=0,pts=[],frame=0
for(let i=0;i<=6;i++){
 let marker=document.createElement('div');main.append(marker)
 if(!i)continue
 let el=document.createElement('article');marker.append(el);panels.push(el)
 if(i<=4){
 let p=projects[i-1],btn=document.createElement('button');btn.textContent=p.querySelector('summary').childNodes[1].textContent;btn.onclick=()=>go(i);menu.append(btn)
 el.innerHTML='<small>0'+i+' / 04　 ·　 '+p.querySelector('span').textContent+'</small><h2>'+btn.textContent+'</h2>'+p.querySelector('p').outerHTML
 }
 else if(i===5){
 el.className='stack'
 el.innerHTML='<h2>Skills</h2><dl>'+[
 ['Languages','Python, Java, TypeScript, HTML, CSS'],
 ['Web & APIs','React, Tailwind CSS, FastAPI, Streamlit'],
 ['AI & search','Gemini, LangChain, FAISS, OCR'],
 ['Data & ML','pandas, NumPy, Random Forest, Isolation Forest'],
 ['Database','MySQL'],
 ['Tools','Git, GitHub, Visual Studio Code'],
 ['Encryption','AES-256-CBC']
 ].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
 }
 else{el.className='contact' ;el.innerHTML='<small>Chennai, India</small><h2>Get in touch</h2><a href="mailto:moahammadrafi06@gmail.com">moahammadrafi06@gmail.com</a><br><a href="tel:+917288831405">+91 72888 31405</a><p><a href="'+links[0].href+'">LinkedIn</a>　　 <a href="'+links[1].href+'">GitHub</a></p>'}
 el.insertAdjacentHTML('beforeend','<button onclick="go('+((i+1)%7)+')">'+(i===6?'Back home ↑':i===5?'Contact ↓':i===4?'Skills ↓':'Next project ↓')+'</button>')
}
function go(i){
 const top=i===0?0:main.children[i].offsetTop-(mobile.matches?document.querySelector('header').offsetHeight:0)
 window.scrollTo({top,behavior:reduce.matches?'instant':'smooth'})
}
const c=document.querySelector('canvas'),g=c.getContext('2d'),fig=c.parentElement
function build(){
 H=main.children[0].offsetHeight;c.width=1600;c.height=800
 g.font='bold 700px Arial';g.textAlign='center';g.fillText('Rafi',800,632)
 let data=g.getImageData(0,0,1600,800).data;pts=[]
 const step=mobile.matches?8:6
 for(let j=0;j<800;j+=step)for(let i=0;i<1600;i+=step)if(data[4*(j*1600+i)+3]>100){
 let z=Math.random();pts.push([i-800,j-400,z,Math.random()-.5,Math.random()-.5])}
 update()
}
function draw(){
 frame=0;g.clearRect(0,0,1600,800);if(progress>=1)return
 x+=(tx-x)*.12;y+=(ty-y)*.12
 let t=reduce.matches?0:progress,gain=t*t
 g.fillStyle=document.body.classList.contains('light')?'#121322':'#eff4ff'
 for(let [a,b,z,u,v] of pts){
 let depth=z*95,angle=x*.36+t*.86,xx=a*Math.cos(angle)+depth*Math.sin(angle),zz=depth*Math.cos(angle)-a*Math.sin(angle)
 let k=1600/(1600+zz),r=(2+z*3)*k*(mobile.matches?1.25:1)
 g.globalAlpha=.26+z*.74
 g.fillRect(800+xx*k+u*1900*gain,400+(b*Math.cos(y*.38)+zz*Math.sin(y*.38))*k+v*1600*gain-230*t,r,r)}
 if(Math.abs(tx-x)+Math.abs(ty-y)>.002)request()
}
function request(){if(!frame)frame=requestAnimationFrame(draw)}
const guide=document.createElement('div');guide.id='guide';document.body.append(guide)
guide.hidden=!['1','true'].includes(new URLSearchParams(location.search).get('markers'))
guide.innerHTML=['Home','LearnAssist','Invoice','Résumé','Cryptic','Skills','Contact'].map((name,i)=>'<span style="top:'+100*i/6+'%">'+name+'</span>').join('')+'<i></i><output></output>'
const clamp=t=>Math.min(1,Math.max(0,t))
const mobile=matchMedia('(max-width:960px),(max-height:780px)')
// Reuse the same project elements when rotating or resizing.
function resetPanels(){
 for(const panel of panels){
   panel.hidden=false
   panel.inert=false
   panel.removeAttribute('style')
   panel.querySelectorAll('dl div').forEach(row=>row.removeAttribute('style'))
 }
 update()
}
mobile.addEventListener('change',resetPanels)
function update(){
 let raw=Math.max(0,Math.min(6,scrollY/main.children[0].getBoundingClientRect().height)) 
 if(mobile.matches){
   const start=document.querySelector('header').offsetHeight
   const y=scrollY+start
   let idx=panels.filter(el=>el.parentElement.offsetTop<=y+1).length
   const current=main.children[idx]
   raw=idx===6?6:idx+clamp((y-current.offsetTop)/current.offsetHeight)
   if(!idx)raw=scrollY/Math.max(1,current.offsetHeight-start)
 }
 const index=Math.floor(raw),local=raw-index
 const t=clamp((local-.12)/.78)
 progress=index+t*t*(3-2*t)
 let n=Math.round(progress)
 meter.style.transform='scaleX('+raw/6+')'
 if(!guide.hidden){
 let out=guide.querySelector('output');guide.querySelector('i').style.top=out.style.top=raw/6*100+'%'
 out.textContent=index===6?'END':local<.12||local>.90?'PIN':'SCRUB '+Math.round(t*100)+'%'
 }
 fig.style.opacity=clamp(1-progress*1.35);fig.style.visibility=progress>=.75?'hidden':'visible'
 if(mobile.matches){
   n=panels.filter(el=>el.parentElement.getBoundingClientRect().top<innerHeight*.48).length
   if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)n=6
   for(const panel of panels){
     const rect=panel.parentElement.getBoundingClientRect()
     const reveal=reduce.matches?1:clamp((innerHeight-rect.top)/(innerHeight*.29))
     panel.style.opacity=.24+.76*reveal
     panel.style.transform='translateY('+((1-reveal)*24)+'px)'
   }
 }else panels.forEach((el,i)=>{
 let d=i+1-progress,dist=Math.abs(d)
 el.hidden=dist>=1;el.inert=n!==i+1;el.style.pointerEvents=el.inert?'none':'auto'
 if(el.hidden)return
 el.style.opacity=clamp(1-dist*1.25)
 el.style.transform='translate(-50%,-50%)'+(reduce.matches?'':' perspective(1100px) translateY('+d*96+'%) rotateX('+d*16+'deg) translateZ('+(-dist*95)+'px)')
 if(i===4)el.querySelectorAll('dl div').forEach((row,j)=>{
 let k=reduce.matches?0:clamp(d*(1.1+j*.28))
 row.style.opacity=1-k;row.style.transform='translateX('+k*65+'px)'
 })
 })
 if(page!==n){page=n;menu.hidden=n<1||n>4
 ;[home,work,skills,contact,...menu.children].forEach((el,i)=>el.classList.toggle('active',i===0?!n:i===1?n>0&&n<5:i===2?n===5:i===3?n===6:n===i-3))
 down.innerHTML=n===6?'↑<span>Home</span>':'<span>'+(n?'0'+n+' / 06':'Scroll')+'</span>↓';down.ariaLabel=mobile.matches?'View projects':n===6?'Back home':'Next section'}
 if(progress<1)request()
}
onpointermove=e=>{if(!reduce.matches&&e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;request()}}
theme.onclick=()=>{theme.setAttribute('aria-pressed',document.body.classList.toggle('light'));request()}
down.onclick=()=>go(mobile.matches?1:(page+1)%7)
let queued=false
addEventListener('scroll',()=>{
 if(queued)return
 queued=true
 requestAnimationFrame(()=>{queued=false;update()})
},{passive:true})
onresize=()=>{H=main.children[0].offsetHeight;update()};onkeydown=e=>{if(e.key.toLowerCase()==='m'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){guide.hidden=!guide.hidden;update()}if(e.key==='Escape'&&!profile.open)go(0)}
build()
