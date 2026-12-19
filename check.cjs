const vm=require('vm'),fs=require('fs'),noop=()=>{},els={},storage={}
const context=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function element(){return {append:noop,cloneNode:element,removeAttribute:noop,setAttribute:noop,animate:()=>({}),toBlob:noop,getContext:()=>context,style:{},showModal:noop,close:noop,focus:noop,select:noop}}
const location={protocol:'file:'};const document={querySelector:s=>els[s]??=element(),createElement:element}
let tests=`
localStorage.removeItem('test-key')
streetFrame(100)
$('#start').onclick()
streetFrame(walkStart+900);streetFrame(walkStart+2300)
frame(arrival+1200)
if(!$('#entry').hidden||$('main').inert)throw Error('intro')
if(timer.textContent!=='30s')throw Error('timer start')
for(const q of bank){
 if(q[5].includes(','))throw Error('multiple splits')
 const seen=new Set()
 for(let tier=1;tier<=5;tier++)for(const entry of q[tier].split(',')){
  for(const alias of new Set(entry.split('|').map(norm))){
   if(!alias||seen.has(alias))throw Error('duplicate '+alias)
   seen.add(alias)
  }
 }
}
state.length=0
if(24*(1-remaining(5))+foamHeight!==12)throw Error('foam boundary')
if(remaining(1)||remaining(3))throw Error('unfinished glass')
for(let q of bank)for(let i=1;i<=5;i++)for(let a of q[i].split(','))for(let k of a.split('|'))if(match(q,norm(k)).tier!==i)throw Error(k)
if(match(bank[0],'negrni').tier!==1)throw Error('typo')
switchMode('again')
deck=[bank[0]]
input.value='unknown test answer'
form.onsubmit({preventDefault(){}})
if(flag.hidden)throw Error('flag hidden')
flag.onclick()
if(JSON.parse(localStorage.getItem('lastcall-review'))[0].answer!==input.value)throw Error('review')
input.value='negrni'
form.onsubmit({preventDefault(){}})
if($('#prompt').textContent!=='Negroni'||anim||state.length||suggestion.hidden)throw Error('silent correction')
$('#edit').onclick()
if(!suggestion.hidden||state.length)throw Error('edit')
form.onsubmit({preventDefault(){}})
$('#accept').onclick()
if(!anim||state[0].name!=='Negroni')throw Error('confirmation')
anim=null;switchMode('daily')
for(let i=1;i<=5;i++){
input.value=deck[i-1][i].split(',')[0].split('|')[0]
form.onsubmit({preventDefault(){}})
if(!anim)throw Error(input.value)
if(sipZoom(0,i)!==1||sipZoom(2.4,i)<1.3||sipZoom(rewardTime(i),i)!==1)throw Error('camera')
for(let u of [0,240,460,650,950,1250,1450,1730,1900,2100,2340,2700,3100,3450])frame(anim.start+u*beatMs/1000)
frame(anim.start+(rewardTime(i)-.35)*beatMs)
if(!anim.tapped)throw Error('missing glass tap')
if(anim.revealed||$('#score').textContent!==(points()-i*5)+' PTS')throw Error('early score')
frame(anim.start+(rewardTime(i)+.1)*beatMs)
if(i<5){
 if(!pendingPour()||pour.hidden||deadline||$('#question').textContent===deck[i][0])throw Error('pause')
 pour.onclick()
 if(pendingPour()||!pour.hidden)throw Error('resume')
}else if(!pour.hidden)throw Error('extra pour')
if(anim|| (i<5&&(!deadline||input.readOnly||$('#question').textContent!==deck[i][0]))||$('#score').textContent!==points()+' PTS')throw Error('late score')
anim=null;render();frame(performance.now())
}
if(points()!==75||read(today).length!==5)throw Error('score')
results()
$('#share').onclick()
if(!navigator.score.includes($('#icons').textContent)||navigator.score.includes('?')||!navigator.score.includes(String.fromCodePoint(129347,32,127866,32,127867,32,127865,32,128081))||!navigator.score.includes('75/125')||state.some(a=>navigator.score.includes(a.name)))throw Error('share')
const snapshot=JSON.stringify(state)
$('#retry').onclick()
if(!practice||state.length||deck!==dailyDeck)throw Error('retry')
for(let i=0;i<5;i++){
 deadline=Date.now()-1
 tick()
 if(anim?.tier!==0||state.length!==i+1)throw Error('timeout')
 for(let u of [.1,.6,.95,1.2,1.8,2.1])frame(anim.start+u*beatMs)
 finishRound()
 if(i<4){
  if(pour.hidden||deadline)throw Error('timeout pause')
  pour.onclick()
 }
}
results()
if(JSON.stringify(read(today))!==snapshot)throw Error('daily overwritten')
$('#random').onclick()
if(state.length||deck[0]===dailyDeck[0]||new Set(deck).size!==bank.length)throw Error('shuffle')
replay.onclick()
$('#daily').onclick()
if(practice||points()!==75||deck!==dailyDeck)throw Error('restore')
document.title='PASS '
`;let code=['questions','art','entry','game'].map(s=>fs.readFileSync(s+'.js','utf8')).join('\n')+tests
vm.runInNewContext(code,{document,location,navigator:{share(data){this.score=data.text}},localStorage:{removeItem:noop,setItem:(k,v)=>storage[k]=v,getItem:k=>storage[k]},window:{},requestAnimationFrame:noop,setInterval:noop,setTimeout:noop,performance})
console.log(document.title)


