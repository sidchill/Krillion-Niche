const $=s=>document.querySelector(s), pub=$('#pub'),ctx=pub.getContext('2d')
let c=ctx
const ink='#190f20',gold='#ffc452',cream='#fff2bd'
function r(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
const glyph='7e0909097e 7f49494936 3e41414122 7f4141221c 7f49494941 7f09090901 3e4149497a 7f0808087f 41417f4141 204040403f 7f08142241 7f40404040 7f020c027f 7f0408107f 3e4141413e 7f09090906 3e4151215e 7f09192946 2649494932 01017f0101 3f4040403f 1f2040201f 7f2018207f 6314081463 0304780403 6151494543 3e4549513e 00427f4000 6251494946 2241494936 1814127f10 2745454539 3e49494932 0171090503 3649494936 064949493e 0201590906 0808080808 6018040300 08083e0808 00005f0000'.split(' ')
function label(s,x,y,f,a=1,b=1){x-=Math.floor((s.length*6*a-a-b+1)/2)
for(let ch of s){let g=glyph['ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789?-/+!'.indexOf(ch)]
if(g)for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(parseInt(g.slice(i*2,i*2+2),16)&1<<j)r(x+i*a,y+j*a,b+a-1,a,f)
x+=6*a}}
function star(x,y,f){r(x-2,y,5,1,f);r(x,y-3,1,7,f);r(x-1,y-1,3,3,f)}
c=$('#logo').getContext('2d')
for(let [y,f] of [[4,'#7c302d'],[2,'#db6128'],[0,cream],[1,gold]])label('LAST CALL',101,y,f,3,3)
for(let x of [10,192]){star(x,11,gold);star(x<100?19:183,5,cream)}
label('DAILY PUB TRIVIA',101,23,'#ffac79')
for(let x of [27,152])r(x,26,23,1,'#b96646')
c=$('#help canvas').getContext('2d');label('?',6,3,gold,1,2)
function speaker(on){c=$('#sound canvas').getContext('2d');c.clearRect(0,0,13,13)
r(0,5,4,4,gold);for(let i=0;i<4;i++)r(3+i,5-i,1,4+2*i,gold)
if(on){r(9,5,1,4,gold);r(11,3,1,8,gold)}else for(let i=0;i<5;i++){r(8+i,4+i,1,1,gold);r(12-i,4+i,1,1,gold)}c=ctx}
speaker(true)
function glow(x,y,size,color){let g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,color);g.addColorStop(1,'transparent');r(x-size,y-size,size*2,size*2,g)}
function bottle(x,y,i){let [dark,light]=[['#17515a','#39b6a0'],['#8f3828','#ef7933'],['#475326','#aabc51'],['#3c4571','#7396bc'],['#752140','#e25257']][i%5],h=10+i%6
r(x-1,y-h-2,10,h+2,ink);r(x+1,y-h-8,6,9,ink);r(x+2,y-h-7,4,8,dark);r(x+2,y-h-7,4,2,gold);r(x,y-h,8,h,dark);r(x+1,y-h,2,h-1,light);r(x,y-h+3,7,5,i%3?'#eeae67':'#ffe3a6');r(x+2,y-h+4,3,3,dark);r(x+2,y-h-4,1,5,light)}
let bg=document.createElement('canvas');bg.width=320;bg.height=132;c=bg.getContext('2d')
r(0,0,320,132,'#291525')
for(let j=0;j<14;j++)for(let i=-1;i<16;i++)r(i*22+j%2*11,j*8,21,7,['#5b2930','#482031','#672e32','#542433'][(i+4+j*j+i*j)%4])
for(let x of [0,103,207,310]){r(x-2,0,14,105,ink);r(x,0,9,105,'#73302a');r(x,0,2,105,'#af5130')}
for(let side of [0,217])for(let y of [32,64,96]){
r(side,y,103,10,ink);r(side,y,103,5,'#8c3d2a');r(side,y,103,2,'#dc733b')
for(let i=0;i<8;i++){let x=side+5+i*12,n=(i*37+y*7+side)%31
if(n%7<2){r(x,y-14,9,8,'#9bc2c780');r(x,y-14,9,1,cream);r(x+1,y-13,1,5,cream);r(x+4,y-6,1,5,cream);r(x+1,y-1,7,1,cream)}
else bottle(x,y,n)}}
for(let x of [117,190]){r(x,13,13,45,ink);r(x+2,15,9,41,'#a84b2b');r(x+3,16,7,39,'#342034');star(x+6,25,gold);r(x+5,34,3,15,'#bb5934')}
r(0,0,320,5,ink);r(0,4,320,2,'#883d29')
c=ctx

// The foam line on the finished pint crosses the middle of the gold G.
const beatMs=1220
const foamHeight=3, splitLevel=(12+foamHeight)/24
function remaining(t,sip=1){
 const finish=t===5?splitLevel:t===1||t===3?0:.3
 return 1-(1-finish)*sip
}
function pint(x,y,p){
 let line=Math.round(24*p)
 for(let i=0;i<24;i++){
  let w=i<10?9:i<15?8:7
  r(x-w,y-24+i,2*w+1,1,'#c2dae0')
  r(x-w+1,y-24+i,2*w-1,1,i<24-line?'#5b454a':i<24-line+foamHeight?'#fff3cb':'#27151b')
  r(x-w+2,y-24+i,1,1,'#fef4cd88')
 }
 r(x-7,y,15,2,cream)
 label('G',x,y-15,'#6b341f',1,2)
 label('G',x,y-16,gold,1,2)
}
function drink(x,y,t,p=1){
 if(t===5)return pint(x,y,p)
let w=[0,8,10,13,12,16][t],h=[0,9,20,19,21,24][t],f=[0,'#ff8530','#e89b22','#542432','#2ee4bc','#ff4275'][t]
r(x-10,y,21,2,'#62282a')
if(t===2){r(x-2,y-h-6,5,8,'#589951');r(x-3,y-h-6,7,2,gold)}
if(t===5){r(x-1,y-8,3,8,cream);r(x-6,y-1,13,1,cream)}
for(let i=0;i<h-(t===5?6:0);i++){let a=Math.floor(w/2)-(t===5?Math.floor(i*.8):0)
r(x-a,y-h+i,2*a+1,1,'#abdfeb');r(x-a+1,y-h+i,2*a-1,1,i>=Math.floor((1-p)*(t===5?9:h))?f:'#472536');r(x-a+2,y-h+i,1,1,cream)}
if(t===3&&p>0){
 let depth=Math.round(h*p)
 r(x-5,y-depth,11,Math.min(4,depth),cream)
 if(depth>5)r(x-4,y-depth+4,3,2,cream)
}
if(p>.85){
if(t===2)r(x-5,y-14,11,7,cream)
if(t>=4){r(x+3,y-h-4,7,7,'#a4db41');r(x+4,y-h-3,5,5,cream);r(x-4,y-h-6,1,9,gold);r(x-6,y-h-5,5,4,'#fd3547')}}}

const lights=['', '#ff9843','#ffda53','#ef85ff','#43ffd2','#ff5785']
function ease(v){
 v=Math.max(0,Math.min(1,v))
 return v*v*(3-2*v)
}
// Each round powers a matching pair of bulbs, including after a reload.
function festoon(z,u,slot){
 for(let side of [-1,1]){
  for(let i=0;i<112;i++)r(160+side*i,3+Math.round(8*Math.sin(i*Math.PI/112)),2,2,ink)
  for(let i=0;i<5;i++){
   let offset=20+i*21,x=160+side*offset,y=8+Math.round(8*Math.sin(offset*Math.PI/112))
   let tier=state[i]?.tier,age=anim&&i===slot?u-1.76:10
   let color=tier&&age>=0?lights[tier]:null
   r(x-2,y-5,5,5,ink);r(x-3,y,7,5,ink)
   r(x-2,y,5,4,color||'#614055');r(x-1,y+4,3,1,color||ink)
   if(color){
    glow(x,y,Math.round(15+2*Math.sin(z*3+i)+22*(1-ease(age/.4))),color+'88')
    r(x-1,y+1,2,2,cream)
    if(age<.28)star(x+side*6,y+4,cream)
   }
  }
 }
}
// Draw a single solid sleeve along the shoulder-to-wrist axis.
function arm(x,y,a,b,fabric,highlight,skin,shadow){
 const length=Math.hypot(a-x,b-y)
 const steps=Math.max(1,Math.ceil(Math.max(Math.abs(a-x),Math.abs(b-y))))
 const wrist=Math.max(0,1-6/Math.max(1,length))
 for(const outline of [true,false]){
  const size=outline?7:5
  for(let i=0;i<=steps;i++){
   const fraction=i/steps*wrist
   const px=x+(a-x)*fraction,py=y+(b-y)*fraction
   r(px-size,py-size,size*2+1,size*2+1,outline?ink:fabric)
  }
 }
 const edge=Math.abs(b-y)>Math.abs(a-x)
 for(let i=0;i<=steps;i++){
  const fraction=i/steps*wrist
  r(x+(a-x)*fraction-5,y+(b-y)*fraction-5,edge?2:11,edge?11:2,highlight)
 }
 r(a-7,b-6,15,13,ink)
 r(a-5,b-4,11,9,skin)
 r(a-5,b+3,11,2,shadow)
}
function sipZoom(u,t){
 if(!t)return 1
 const landing=rewardTime(t)
 return 1+.32*ease((u-1.52)/.86)*(1-ease((u-landing+.91)/.91))
}
const portraitPhone=window.matchMedia?.('(max-width:600px) and (orientation:portrait)')
function frame(ms){
c=ctx;c.drawImage(bg,0,0)
let z=ms/1000,u=anim?(ms-anim.start)/beatMs:0,t=anim?.tier||0,slot=state.length-1
// The close-up shows about 200 canvas pixels, from the patron to the last glass.
const seatX=i=>80+(portraitPhone?.matches?30:40)*i
pub.style.transform='scale('+sipZoom(u,t)+')'
for(let x of [64,256]){
r(x,0,2,17,ink);r(x-5,14,12,5,'#cc7135')
for(let i=0;i<10;i++)r(x-6-i,18+i,14+i*2,1,i<8?'#8e3929':gold)
r(x-10,28,22,3,cream);r(x-4,31,10,3,gold);glow(x,31,45+Math.round(2*Math.sin(z*4)), '#ff902388')}
for(let i=0;i<16;i++)r((i*91+z*3)%320,92-(i*31+z*6)%85,1,1,'#ffce7366')
festoon(z,u,slot)
let shake=t===4&&u<.45?Math.round(5*Math.sin(u*41)):0
let lean=Math.round(-10*Math.sin(Math.PI*ease((u-1.19)/.72)))
c.save();c.translate(160+lean,Math.round(2*Math.sin(z*2))+Math.round(shake/2))
function box(x,y,w,h,f){r(x,y,w,h,f)}
box(-29,68,58,38,ink);box(-24,66,48,34,'#eee0bc');box(-19,69,38,32,'#236064');box(-14,70,28,30,'#163747')
for(let x of [-14,10]){box(x,70,4,12,'#ab592f');box(x,79,4,3,gold)}
box(-7,71,14,5,'#cb3d32');box(-2,72,4,4,'#ff7041')
const skin='#ffb36c',shade='#cd5a39'
box(-21,25,42,37,ink);box(-16,21,33,48,ink);box(-12,63,24,8,ink)
for(let x of [-24,17]){box(x,43,8,13,ink);box(x+2,45,5,8,shade)}
box(-18,31,36,27,shade);box(-16,33,31,25,skin);box(-13,52,27,13,skin)
box(-23,23,43,10,ink);box(-18,18,33,10,ink);box(-10,15,20,8,ink);box(-19,26,10,12,ink);box(11,28,8,10,ink)
box(-16,22,24,4,'#673043');box(-9,19,21,3,'#914335');box(-19,26,8,4,'#673043')
for(let x of [-12,6]){box(x-1,38+(t&&u<2.8? -2:0),9,3,ink);box(x+2,44,4,z%3.7<.15||t&&u<1.8&&x>0?1:5,ink);box(x-2,50,7,3,'#f57950')}
box(-4,47,9,6,'#ff9257');box(-2,47,5,2,'#ffda88')
box(-14,55,29,5,ink);box(-10,53,21,4,ink);box(-17,53,5,5,ink);box(13,53,5,5,ink);box(-6,59,13,5,ink);box(-4,59,9,t&&u<2.95?3:1,cream)
c.restore()
r(0,97,320,35,ink);r(0,99,320,27,'#aa4828');for(let i=0;i<4;i++){r(0,99+7*i,320,2,'#e47a38');r(0,105+i*7,320,1,'#61252a');for(let j=0;j<14;j++)r((j*73+i*29)%320,102+i*7,6+j%12,1,'#83302a')}
r(0,126,320,2,'#ffb653');r(0,129,320,3,'#652332')
for(let i=0;i<5;i++){let x=seatX(i);r(x-14,117,29,6,'#50212a');r(x-12,116,25,5,'#d48b51');r(x-10,117,21,3,'#894536')

}
let slide=1-(1-ease((u-1.32)/.62))**2
let x=Math.round(160-70*slide),y=Math.round(102+16*slide)
let fill=ease((u-.52)/.74),tilt=ease((u-.32)/.23)*(1-ease((u-1.24)/.18))
let lift=ease(u/.23)*(1-ease((u-1.25)/.32))
let hx=130+shake+Math.round(12*tilt),hy=96-Math.round(28*lift)+shake
// Release the glass after the initial push.
for(let d of [-1,1]){
 let a=160+d*30,b=95
 if(t&&u<1.6&&d<0&&t!==2){a=hx;b=hy}
 if(t&&d>0){
  let reach=ease(u/.28)*(1-ease((u-1.42)/.36))
  a+=Math.round((x+12-a)*reach);b+=Math.round((y-7-b)*reach)
 }
 arm(160+lean+d*26,79,a,b,'#ffdfae','#fff1cb',skin,shade)
}
if(t&&t!==2&&u<1.55){
 c.save();c.translate(hx,hy);c.rotate(.12+2.03*tilt)
 if(t===4){
  r(-6,-16,13,26,'#b3d6db');r(-4,-15,3,24,cream)
  r(-4,-20,9,5,'#7298ac');r(-5,-11,11,2,'#486277')
 }else bottle(-4,10,t)
 c.restore()
 r(hx-6,hy-3,9,8,skin);r(hx-6,hy,7,1,shade)
 if(u>.55&&u<1.24){
  let top=t>=4?78:74
  r(158,top,2,Math.max(1,Math.round(101-top-fill*[0,9,0,19,21,15][t])),lights[t])
  r(158,top+Math.floor(u*55)%6,1,3,cream)
 }
}
for(let i=0;i<5;i++){
 let tier=state[i]?.tier,px=seatX(i)
 if(!tier||anim&&i===slot)continue
 glow(px,116,18,lights[tier]+'55')
 r(px-10,120,21,1,lights[tier])
 drink(px,118,tier,remaining(tier))
 if(tier>=4&&Math.sin(z*3+i)>.95)star(px-7,98,cream)
}
if(t&&u<1.82){
 if(u>1.7)glow(x,112,28,lights[t]+'77')
 if(t===2){
  y-=Math.round(8*Math.sin(Math.PI*ease(u/.58)))
  drink(x,y,t)
  if(u<.42)r(x-4,y-28,9,3,gold)
  else if(u<1.15){
   let v=(u-.42)/.73
   r(x+34*v,74-19*Math.sin(v*Math.PI)+25*v,7,2,gold)
   for(let i=0;i<6;i++)r(x+Math.sin(i*7)*v*12,76-v*20+i,2,2,cream)
  }
 }else drink(x,y,t,fill)
 if(t===3&&u>.85&&u<1.68){
  for(let i=0;i<14;i++)r(x-4+i%9,y-14+Math.floor((i*7+u*23)%12),1,1,'#d8925d')
 }
 if(u>1.66){
  let v=ease((u-1.66)/.52)
  for(let i=0;i<t*3;i++){
   let angle=i*2.4,radius=10+v*22
   let sx=x+Math.cos(angle)*radius,sy=y-12+Math.sin(angle)*radius-12*v
   if(v<.7)star(Math.round(sx),Math.round(sy),i%2?gold:lights[t])
   else if(v<.94)r(sx,sy,2,2,cream)
  }
 }
}

c.save()
if(arrival!==null){
 const elapsed=(ms-arrival)/1000
 const walk=ease(elapsed/.78),sit=ease((elapsed-.76)/.38)
 r(27,124,42,7,'#542335');r(27,124,42,2,gold)
 c.translate(Math.round(-82*(1-walk)),Math.round(-10*(1-sit)+2*Math.sin(walk*19)))
 if(elapsed>=1.14)finishIntro()
}
const missed=anim&&t===0
if(missed)c.translate(-Math.round(8*Math.sin(Math.PI*ease((u-1.05)/.38))),0)
customer(z,u,t,seatX(slot))
c.restore()
if(missed)bouncer(u)
if(lastPour){
 const age=(ms-lastPour.start)/1000
 if(age>1.1||anim)lastPour=null
 else{
  const {seat,tier}=lastPour
  const y=Math.round(89-15*ease(age))
  c.save()
  c.globalAlpha=1-ease((age-.65)/.45)
  label('+'+5*tier,seat,y+1,ink)
  label('+'+5*tier,seat,y,gold)
  for(let i=0;i<tier;i++)star(seat+Math.cos(i*4)*15,y+9+Math.sin(i*4)*6,lights[tier])
  c.restore()
 }
}
requestAnimationFrame(frame)}

// Foreground patron, facing the bartender in profile.
let lastPour=null
const rewardTime=t=>t===5?3.86:3.47
function crown(x,y){
 r(x-6,y+1,13,4,gold)
 for(let i=-1;i<=1;i++){
  r(x+5*i-1,y-2,3,5,gold)
  r(x+5*i,y-3,1,2,cream)
 }
 r(x-5,y+5,11,1,'#cf6539')
 r(x-1,y+1,3,3,'#ff3960')
}
function roundBadge(x,t){
 const color=lights[t]||'#624259'
 r(x-15,62,31,50,color)
 r(x-14,63,29,48,'#27182c')
 if(!t){label('-',x,83,color);return}
 glow(x,82,15,color+'77')
 drink(x,94,t,t===5?splitLevel:1)
 if(t===5)crown(x,63)
 else if(t>=3)star(x-10,68,color)
 for(let i=0;i<t;i++)r(x-2*t+4*i,97,3,2,color)
 label('+'+5*t,x,102,cream)
}
function customer(z,u,t,seat){
 const special=t===5, end=special?3.16:2.77
 const reach=ease((u-1.49)/.33)*(1-ease((u-end-.36)/.24))
 // Accelerate into the bar, then rebound two pixels before releasing.
 const fall=Math.min(1,Math.max(0,(u-end)/.31))
 const impact=u-end-.31
 const lift=ease((u-1.82)/.46)*(1-fall*fall)
 const sip=ease((u-2.28)/(special?.62:.31))
 const tilt=sip*(1-ease((u-end+.18)/.18))
 const skin='#e98a56',shadow='#aa4c36',hair='#392136',coat='#30578b'
 const bob=Math.round(Math.sin(z*2)-3*tilt)
 // A mustard beanie, dark beard and denim jacket.
 r(22,104,52,30,ink);r(29,97,34,18,ink)
 r(24,108,47,24,coat);r(31,101,30,10,'#679ac0')
 r(26,113,4,19,'#4979aa');r(53,110,5,22,'#172f58')
 c.save();c.translate(0,bob)
 r(26,61,39,35,ink);r(32,70,35,30,ink);r(39,94,22,10,ink)
 r(31,68,32,23,skin);r(60,76,8,7,skin);r(65,81,4,3,shadow)
 r(28,71,17,24,hair);r(40,82,10,15,hair);r(44,89,21,10,hair)
 r(38,79,8,10,skin);r(39,82,4,4,shadow)
 r(52,71,10,3,hair);r(56,76,4,tilt>.2||z%4<.15?1:5,ink)
 r(54,83,8,3,'#c76347');r(59,86,8,tilt>.1?4:2,ink)
 r(25,57,37,14,ink);r(31,53,25,6,ink);r(23,65,43,9,ink)
 r(27,59,33,10,'#db682d');r(32,55,22,5,gold);r(25,66,39,6,gold)
 for(let i=27;i<64;i+=5)r(i,67,2,5,'#db772f')
 c.restore()
 let h=[0,9,20,19,21,24][t],w=[0,4,5,6,6,9][t]
 let transfer=ease((impact-.13)/.25)
 let x=90+(66+w-90)*lift+(seat-90)*transfer,y=118+(87+bob+h-118)*lift
 if(impact>0&&impact<.12)y-=2*Math.sin(Math.PI*impact/.12)
 let angle=-tilt*(special?.96:1.15)
 let handX=x-(seat-90)*transfer-w+Math.cos(angle)*w-Math.sin(angle)*h*.65
 let handY=y-h+Math.sin(angle)*w+Math.cos(angle)*h*.65
 // Slide the finished drink to its coaster after release.
 if(t&&u>=1.82){
  c.save();c.translate(Math.round(x-w),Math.round(y-h));c.rotate(angle)
  drink(w,h,t,remaining(t,sip))
  c.restore()
 }
 if(t&&impact>=0&&impact<.38){
  if(!anim.tapped){
   anim.tapped=true
   effect(155,64,.095)
   effect(1020,840,.045)
  }
  const rim=118-h-(t===2?6:0)
  for(const [side,distance,height,duration] of [[1,18,7,.34],[-1,13,5,.29],[1,11,10,.37]]){
   const p=impact/duration
   if(p>=1)continue
   const px=90+side*((t===2?1:w-1)+distance*p)
   const py=rim+(118-rim)*p*p-4*height*p*(1-p)
   r(px,py,2,2,t===5||t===3?cream:lights[t])
   r(px,py-1,1,1,cream)
  }
 }
 let a=61+(handX-61)*reach,b=122+(handY-122)*reach
 arm(46,119,a,b,coat,'#6594bd',skin,shadow)
 if(t&&u>1.82&&u<2.62){
  for(let i=0;i<t+2;i++){
   const phase=(u-1.82)*1.25, side=i%2?1:-1
   const px=x+side*(12+phase*11),py=y-h-((phase*30+i*7)%25)
   if(i%3===0)star(px,py,cream)
   else r(px,py,2,2,lights[t])
  }
 }
 if(t&&u>=rewardTime(t)){
  lastPour={seat,tier:t,start:performance.now()}
  revealReward()
 }
}

function bouncer(u){
 const x=Math.round(363-123*ease(u/.4)+123*ease((u-1.66)/.46))
 const swing=ease((u-.38)/.21)*(1-ease((u-.64)/.5))
 const hand=x-18-37*swing, wrist=76-26*swing
 // Black blazer, red tie, shades and earpiece.
 r(x-32,66,65,32,ink);r(x-29,69,59,28,'#343147')
 r(x-10,68,20,28,cream);r(x-4,69,8,27,'#be3a39')
 for(let i=0;i<15;i++){
  r(x-17,68+i*2,7+i,2,ink);r(x+11-i,68+i*2,7+i,2,ink)
 }
 r(x-20,32,41,37,ink);r(x-15,27,30,45,ink)
 r(x-17,34,35,31,'#ac5c3f');r(x-13,30,26,38,'#db8751')
 r(x-20,43,40,4,ink);r(x-17,45,14,8,ink);r(x,45,14,8,ink)
 r(x-15,46,6,2,'#7696ae');r(x+2,46,6,2,'#7696ae')
 r(x-9,60,13,3,ink);r(x+16,49,4,9,cream)
 arm(x-23,76,hand,wrist,'#343147','#56516a','#db8751','#ac5c3f')
 if(u<.59)drink(hand,wrist-3,2)
 else if(u<1.06){
  const p=(u-.59)/.47
  for(let i=0;i<22;i++){
   const q=Math.max(0,p-i*.004)
   r(185-135*q,42+29*q-24*Math.sin(q*Math.PI)+Math.sin(i*8)*i*.35,4,4,i%4?gold:cream)
  }
 }else{
  if(!anim.splash){anim.splash=true;effect(1100,70,.28,'sawtooth');effect(180,48,.38)}
  const age=u-1.06
  for(let i=0;i<42;i++){
   const v=age*(45+i%7*10)
   const y=72+Math.sin(i*4)*v+125*age*age
   if(y<127)r(50+Math.cos(i*4)*v,y,3,4,i%3?gold:cream)
  }
  for(let i=0;i<6;i++)r(28+i*7,67,3,Math.floor(4+age*(6+i*3)),gold)
  r(96,36,128,26,ink);label('TIME UP!',160,42,gold,2,2)
 }
}
