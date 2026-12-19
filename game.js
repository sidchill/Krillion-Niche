const day=()=>Math.floor(Date.now()/86400000),today=day(),key=d=>'lastcall-'+d
let seed=today,deck=bank.slice()
for(let i=deck.length-1;i>0;i--){
 seed=seed*16807%2147483647
 let j=seed%(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]
}
const norm=s=>s.normalize('NFD').toLowerCase().replace(/^the +/,'').replace(/&/g,'and').replace(/[^a-z0-9]/g,'')
function near(a,b){
 if(Math.min(a.length,b.length)<5||Math.abs(a.length-b.length)>1)return false
 if(a.length<b.length)return near(b,a)
 let i=0;while(i<a.length&&a[i]===b[i])i++
 return a.slice(i+1)===b.slice(i+(a.length===b.length?1:0))||
 (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
function match(q,a){
 let fuzzy
 for(let tier=1;tier<=5;tier++)for(let entry of q[tier].split(',')){
 let aliases=entry.split('|'),result={tier,name:aliases[0],keys:aliases.map(norm)}
 if(result.keys.includes(a))return result
 if(result.keys.some(k=>near(a,k)))fuzzy=result
 }
 return fuzzy
}
let saved=true
function read(d){try{return JSON.parse(localStorage.getItem(key(d)))||[]}catch{saved=false;return []}}
let state=read(today),anim=null,on=true,ac
const form=$('form'),input=$('input'),note=$('#note'),modal=$('dialog'),info=$('#info'),showResults=$('#results'),names=['Timed out','Common','Uncommon','Rare','Very rare','One in an Alcoholic'],drinks=['','Shot','Lager','Stout','Cooler','Split the G']

const dailyDeck=deck,dailyState=state,replay=$('#replay')
const pour=$('#pour')
function pendingPour(){
 if(!state.length||state.length>=5)return false
 try{return JSON.parse(localStorage.getItem(key(today)+'-timer'))?.round!==state.length}
 catch{return true}
}
let practice=false,paused=pendingPour()
function switchMode(mode){
 if(anim)return
 modal.close()
 practice=mode!=='daily'
 state=practice?[]:dailyState
 paused=!practice&&pendingPour()
 if(mode==='shuffle'){
  const previous=deck[0]
  deck=bank.slice()
  for(let i=deck.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  if(deck[0]===previous)[deck[0],deck[1]]=[deck[1],deck[0]]
 }else if(mode!=='again')deck=dailyDeck
 render();beginRound()
}
function replayOptions(){
 info.innerHTML+='<div><button id=retry>Replay '+(practice?'this set':'today')+'</button><button id=random>Shuffle 5</button></div>'
 $('#retry').onclick=()=>switchMode('again')
 $('#random').onclick=()=>switchMode('shuffle')
 if(practice){

  $('#daily').onclick=()=>switchMode('daily')
 }
}
const dailyButton=()=>practice?'<button id=daily>Back to daily</button>':''
const flag=$('#flag')
let pending=[]
try{pending=JSON.parse(localStorage.getItem('lastcall-review'))||[]}catch{}
flag.onclick=()=>{
 const question=deck[state.length][0],answer=input.value.trim()
 if(!answer)return
 if(!pending.some(v=>v.question===question&&norm(v.answer)===norm(answer)))pending.push({question,answer})
 try{localStorage.setItem('lastcall-review',JSON.stringify(pending));note.textContent='Saved for local review.'}
 catch{note.textContent='Saved for this session.'}
 flag.hidden=true
}
replay.onclick=()=>{
 if(anim)return
 info.innerHTML='<b>REPLAY</b><p>Practice as often as you like. Your daily score and streak stay saved.</p>'+dailyButton()
 if(pending.length)info.innerHTML+='<button id=export>Export flagged answers ('+pending.length+')</button>'
 replayOptions()
 if(pending.length)$('#export').onclick=()=>{
  const link=document.createElement('a')
  link.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(pending,null,2))
  link.download='answers-for-review.json';link.click()
 }
 modal.showModal()
}
function tone(hz){if(!on||!window.AudioContext)return
 ac??=new AudioContext()
 let o=ac.createOscillator(),g=ac.createGain()
 o.type='square';o.frequency.value=hz;o.connect(g);g.connect(ac.destination);g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.18);o.start();o.stop(ac.currentTime+.2)}

function effect(start,end,duration,type='sine'){
 if(!on||!window.AudioContext)return
 ac??=new AudioContext()
 const now=ac.currentTime,o=ac.createOscillator(),g=ac.createGain()
 o.type=type;o.frequency.setValueAtTime(start,now)
 o.frequency.exponentialRampToValueAtTime(end,now+duration)
 g.gain.setValueAtTime(.001,now)
 g.gain.exponentialRampToValueAtTime(.09,now+.008)
 g.gain.exponentialRampToValueAtTime(.001,now+duration)
 o.connect(g);g.connect(ac.destination);o.start();o.stop(now+duration)
}
function serveSounds(t){
 const run=anim
 const at=(time,play)=>setTimeout(()=>{if(anim===run)play()},time*beatMs)
 effect(620,840,.12)
 if(t===2)at(.42,()=>effect(125,920,.13,'triangle'))
 if(t===4)for(let i=0;i<5;i++)at(.08*i,()=>effect(1600,230,.06,'triangle'))
 for(let i=0;i<t+2;i++)at(.56+i*.09,()=>effect(185+i*37,410+i*61,.11))
 at(1.8,()=>effect(1630,1580,.32))
 at(2.36,()=>effect(350,90,.22))
}
function revealReward(){
 if(anim.revealed)return
 anim.revealed=true
 const t=anim.tier
 finishRound()
 effect(2140,2070,.45)
 const melody=[null,[880,1320],[660,880,1320],[523,659,784,1047],[587,740,880,1175,1480],[523,659,784,1047,1319,1568,2093]][t]
 melody.forEach((hz,i)=>setTimeout(()=>effect(hz,hz,.32,'triangle'),80+i*96))
}
$('#sound').onclick=()=>{speaker(on=!on);tone(440)}
$('#help').onclick=()=>{
info.innerHTML='<b>HOW TO PLAY</b><p>Type one answer per round. The first accepted answer counts. You have 30 seconds. Retry until time runs out. A timeout earns zero. Use each answer once.</p>'+names.slice(1).map((s,i)=>s+' · '+(i+1)*5+' pts · '+drinks[i+1]).join('<br>')+'<p>Rarity is hand-rated. All drinks are virtual. Five new rounds at midnight UTC.</p>';modal.showModal()}
const points=()=>state.reduce((n,a)=>n+a.tier*5,0)
// All prompts share one grid cell so line wrapping cannot move the camera.
for(const q of bank){
 const measure=document.createElement('div')
 measure.className='measure'
 measure.textContent=q[0]
 $('#prompts').append(measure)
}
function render(){
 clearSuggestion()
 const hidden=anim&&!anim.revealed
 let n=state.length-(hidden?1:0)
 replay.disabled=!!anim
 form.querySelector?.("button.primary")?.toggleAttribute("disabled",!!anim)
 $('#round').textContent=(practice?'PRACTICE ':'ROUND ')+Math.min(anim||paused?state.length:n+1,5)+' / 5'
 $('#dots').textContent=Array.from({length:5},(_,i)=>i<n?state[i].tier?'◆':'×':'◇').join(' ')
 $('#score').textContent=(points()-(hidden?5*anim.tier:0))+' PTS'
 if(anim)return
 const question=$('#question')
 pour.hidden=!paused
 const last=state[n-1]
 const nextText=paused?(last.tier?drinks[last.tier]+' · +'+last.tier*5+' pts':"Time’s up · 0 pts"):n===5?'Last call!':deck[n][0]
 if(question.textContent&&question.textContent!==nextText&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
  const copy=question.cloneNode(true)
  copy.removeAttribute('id')
  copy.className='measure'
  copy.style.visibility='visible'
  copy.setAttribute('aria-hidden','true')
  $('#prompts').append(copy)
  copy.animate([{opacity:1},{opacity:0,transform:'translateY(-5px)'}],{duration:170,fill:'forwards'}).onfinish=()=>copy.remove()
  question.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:220,delay:130,fill:'backwards'})
 }
 question.textContent=nextText
 form.style.display=paused||n===5?'none':'flex'
 showResults.hidden=n!==5
 note.textContent=!saved&&!practice?'Storage unavailable':''
 input.value='';input.readOnly=paused
}
const suggestion=$('#suggest')
function clearSuggestion(){
 flag.hidden=true
 suggestion.hidden=true
 $('#accept').onclick=null
}
input.oninput=clearSuggestion
input.onkeydown=e=>{if(e.key==='Escape')clearSuggestion()}
$('#edit').onclick=()=>{clearSuggestion();input.focus()}
const timer=$('#timer')
let deadline=0
function beginRound(){
 deadline=0
 timer.textContent=''
 $('#fill').style.transform='scaleX(0)'
 if(paused||state.length>=5)return
 deadline=Date.now()+30000
 if(!practice)try{
  const id=key(today)+'-timer'
  const last=JSON.parse(localStorage.getItem(id)||'null')
  if(last?.round===state.length&&Number.isFinite(last.until))deadline=last.until
  localStorage.setItem(id,JSON.stringify({round:state.length,until:deadline}))
 }catch{saved=false}
 tick()
}
function tick(){
 if(!deadline||anim)return
 const left=Math.max(0,Math.ceil((deadline-Date.now())/1000))
 $('#fill').style.transform='scaleX('+Math.min(1,Math.max(0,(deadline-Date.now())/30000))+')'
 if(timer.textContent!==left+'s')timer.textContent=left+'s'
 timer.className=left<=5?'urgent':''
 if(!left)commit({tier:0})
}
setInterval(tick,100)
function finishRound(){
 anim=null
 paused=state.length<5
 render()
 if(paused)return pour.focus({preventScroll:true})
 beginRound()
 if(state.length===5)results()
}
pour.onclick=()=>{
 if(!paused)return
 paused=false
 render()
 beginRound()
 input.focus({preventScroll:true})
}
function commit(a){
 if(paused||anim||state.length>=5)return
 if(deadline&&Date.now()>=deadline)a={tier:0}
 deadline=0
 timer.textContent=a.tier?'':'0s'
 $('#fill').style.transform='scaleX(0)'
 clearSuggestion()
 if(day()!==today)return location.reload()
 state.push(a)
 if(!practice)try{localStorage.setItem(key(today),JSON.stringify(state))}catch{saved=false}
 let t=a.tier
 if(t){
 anim={start:performance.now(),tier:t};input.readOnly=true
 note.textContent=''
 render();serveSounds(t)
 }else{
  if(modal.open)modal.close()
  anim={start:performance.now(),tier:0,revealed:true}
  input.readOnly=true;note.textContent=''
  render()
  effect(250,90,.3,'triangle')
 }
 if(!t)setTimeout(finishRound,2650)
}
form.onsubmit=e=>{
 e.preventDefault();tick();if(paused||anim||state.length>=5)return
 let a=match(deck[state.length],norm(input.value))
 if(!a||state.some(b=>b.keys?.some(k=>a.keys.includes(k)))){
 note.textContent=a?'Already used. Try another.':'Not on our list. Try another.'
 flag.hidden=!!a||!norm(input.value)
 input.select();tone(120);return}
 if(!a.keys.includes(norm(input.value))){
  $('#prompt').textContent=a.name
  suggestion.hidden=false
  $('#accept').onclick=()=>{if(!anim&&!suggestion.hidden)commit(a)}
  return
 }
 commit(a)}
showResults.onclick=results
function results(){
 let best=state.slice().sort((a,b)=>b.tier-a.tier)[0],count=state.filter(a=>a.tier).length,streak=1
 while(read(today-streak).length===5)streak++
 info.innerHTML='<canvas id=card width=192 height=134></canvas><button class=primary id=share>Share score</button><div><button id=copy>Copy score</button><button id=save>Save PNG</button></div><div id=icons></div><div id=status role=status></div>'+ (best.tier?'Rarest | '+best.name+' | '+names[best.tier]+' ('+best.tier*5+' pts)<br>':'')
 info.innerHTML+=dailyButton()
 replayOptions()
 const card=$('#card')
 c=card.getContext('2d')
 r(0,0,192,134,gold);r(2,2,188,130,ink);label('LAST CALL',96,8,gold,2,2)
 label(new Date(today*86400000).toISOString().slice(0,10),96,27,cream)
 label(points()+' / 125 PTS',96,40,cream,2)
 state.forEach(({tier},i)=>roundBadge(28+34*i,tier))
 label(count+' DRINKS  '+(practice?'PRACTICE':streak+' DAY STREAK'),96,119,gold);c=ctx
 let out=document.createElement('canvas');out.width=960;out.height=670
 let g=out.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(card,0,0,960,670)
 $('#save').onclick=()=>{let a=document.createElement('a');a.download='last-call.png';a.href=out.toDataURL();a.click()}
 const summary=['Last Call | '+(practice?'Practice':new Date(today*86400000).toISOString().slice(0,10)),
 points()+'/125 pts | '+count+' drinks',state.map(a=>String.fromCodePoint([0x2B1B,0x1F943,0x1F37A,0x1F37B,0x1F379,0x1F451][a.tier])).join(' '),
 practice?'':streak+' day streak',/^https?:$/.test(location.protocol)?location.href:''].filter(Boolean).join('\n')
 $('#icons').textContent=summary.split('\n')[2]
 const status=$('#status')
 async function copyScore(){
  try{await navigator.clipboard.writeText(summary);status.textContent='Score copied!'}
  catch{
   status.innerHTML='<textarea readonly aria-label="Score to copy" rows=5></textarea>'
   const field=status.firstChild;field.value=summary;field.select()
  }
 }
 $('#copy').onclick=copyScore
 let file
 out.toBlob(blob=>{if(blob&&typeof File!=='undefined')file=new File([blob],'last-call.png',{type:'image/png'})})
 $('#share').onclick=async()=>{
  const data={title:'Last Call',text:summary}
  try{
   if(file&&navigator.canShare?.({files:[file]}))data.files=[file]
   if(navigator.share)await navigator.share(data)
   else await copyScore()
  }catch(e){if(e.name!=='AbortError')await copyScore()}
 }
 modal.showModal()
}
render();openPub()
setInterval(()=>{if(day()!==today)location.reload()},30000)
