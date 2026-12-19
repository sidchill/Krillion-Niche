let arrival=null,walkStart=null
function finishIntro(){
 arrival=null
 $('#entry').hidden=true
 $('main').inert=false
 beginRound()
}
function openPub(){
 $('#start').onclick=()=>{
  walkStart=performance.now()
  $('#start').hidden=true
  tone(330)
 }
 requestAnimationFrame(streetFrame)
}
function streetFrame(ms){
 if($('#entry').hidden||arrival!==null)return
 const time=ms/1000,u=walkStart===null?0:(ms-walkStart)/1000
 if(u>=2.2){
  arrival=ms
  $('#entry').style.background='transparent'
  $('#street').hidden=true
  tone(660)
  requestAnimationFrame(frame)
  return
 }
 const street=$('#street')
 const portrait=window.innerHeight>=window.innerWidth
 const height=portrait?Math.ceil(320*window.innerHeight/(1.32*window.innerWidth)):180
 if(street.height!==height)street.height=height
 const sky=Math.round((height-180)*.47)
 c=street.getContext('2d')
 c.save()
 c.translate(0,sky)
 r(0,-sky,320,height,'#21172f')
 for(let i=0;i<sky;i++)r(i*73%320,-1-i,1,1,i%6?'#965672':cream)
 for(let i=0;i<55;i++)r(i*71%320,i*i%50,1,1,i%4?'#965672':cream)
 r(0,115,320,height,'#302036')
 for(let j=0;j*8<height-sky-115;j++)for(let i=-1;i<17;i++)r(i*21+j%2*10,116+j*8,20,7,['#422739','#362339','#49293a'][(i+j+3)%3])
 r(23,26,274,90,ink)
 for(let j=0;j<14;j++)for(let i=0;i<16;i++)r(25+i*17,31+j*6,16,5,(i+j)%3?'#68303a':'#512336')
 for(let x of [21,288,120,189]){
  r(x,28,11,88,ink);r(x+2,32,7,82,'#733737');r(x+3,33,2,80,'#ac5838')
 }
 for(let x of [41,207]){
  r(x,54,72,56,ink);r(x+3,57,66,49,'#ed8446')
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   let a=x+5+i*16,b=59+j*15
   r(a,b,14,13,j===0?'#ffe39a':'#ffb34d')
   r(a+2,b,2,10,'#fff4bc')
  }
  for(let i=0;i<9;i++){
   let a=x+5+i*7,h=5+(i*7)%8
   r(a,105-h,5,h,ink);r(a+1,101-h,2,5,ink)
  }
  r(x-3,108,78,3,'#ae5536')
  glow(x+36,78,52,'#ffae402e')
 }
 r(132,49,56,68,ink);r(135,52,50,63,'#ffb451')
 const door=Math.round(48*(1-ease((u-1.18)/.45)))
 if(door){
  c.save();c.translate(136,0);c.scale(door/48,1)
  r(0,53,48,62,'#582536');r(4,57,40,29,ink)
  r(6,59,36,25,'#ffbc64');r(23,58,3,27,ink);r(5,70,39,3,ink)
  r(4,89,40,23,'#8b4032');r(39,88,5,4,gold)
  c.restore()
 }
 r(12,22,296,10,ink);r(14,23,292,3,'#ae573d')
 r(86,8,148,39,ink);r(89,11,142,33,gold);r(91,13,138,29,'#462034')
 label('LAST CALL',160,16,cream,2,2);label('DAILY PUB TRIVIA',160,33,gold)
 for(let x of [102,218])star(x,23,Math.sin(time*4)>0?gold:cream)
 for(let x of [125,194]){
  r(x-5,57,11,18,ink);r(x-3,60,7,12,cream)
  glow(x,66,24,'#ffaa45aa')
 }
 const walk=ease(u/1.85),step=walk*Math.PI*12
 const x=Math.round(57+103*walk),y=Math.round(128-14*walk-2*Math.abs(Math.sin(step)))
 r(x-13,y,27,3,'#190f2088')
 c.save();c.translate(x,y)
 for(let d of [-1,1]){
  let foot=Math.round(d*Math.sin(step)*5)
  r(foot+d*3-3,-12,6,12,ink);r(foot+d*3-3,-3,9,3,'#a35438')
 }
 r(-10,-30,21,21,ink);r(-8,-28,17,17,'#30578b')
 r(-6,-27,3,14,'#679ac0')
 r(-9,-43,19,16,ink);r(-7,-41,15,13,'#392136')
 if(walk<.92){
  r(1,-39,8,9,'#e98a56');r(6,-37,2,3,ink);r(8,-34,3,3,'#e98a56')
 }
 r(-8,-48,16,8,'#db682d');r(-10,-43,21,5,gold)
 let armX=Math.round(Math.sin(step)*6)
 r(armX-4,-25,7,10,'#4979aa');r(armX-4,-16,7,5,'#e98a56')
 c.restore()
 if(u>1.78)r(0,-sky,320,height,'rgba(16,9,22,'+ease((u-1.78)/.4)+')')
 c.restore()
 c=ctx
 requestAnimationFrame(streetFrame)
}
