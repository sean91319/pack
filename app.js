const $=s=>document.querySelector(s)
const paths={
reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
menu:'M5 12h.3M12 12h.3M19 12h.3',
home:'M3 10l9-7 9 7v10H3zM10 20v-7h4v7',
plane:'M3 13l7-3V4q2-5 4 0v6l7 3v3l-7-1v4l2 2v1l-4-1-4 1v-1l2-2v-4l-7 1z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
snow:'M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M3 14l4 1-1 4M21 10l-4-1 1-4M21 14l-4 1 1 4',
pc:'M4 16V5h16v11M2 19l2-3h16l2 3H2z',
cam:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
shoe:'M3 8l4 2 4-4 5 6 5 2 1 5H2v-8zM3 16h18M13 9l-2 2m5 1-2 2',
case:'M5 6h14q2 0 2 2v11H3V8q0-2 2-2M9 6V2h6v4M8 10v5m8-5v5M6 19v2m12-2v2',
bag:'M4 21V11a8 8 0 0 1 16 0v10zM10 3V1h4v2M8 21v-7h8v7M10 9h4',
moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',
rise:'M2 17h20M5 21h14M7 17a5 5 0 1 1 10 0M12 3v6m-3-3 3-3 3 3M3 10l2 2m14 0 2-2',
shirt:'M8 3a4 4 0 0 0 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6z',
wash:'M7 9h10q2 0 2 3v9H5v-9q0-3 2-3M10 9V5h4v4M12 5V2H6v1M9 14h6m-6 3h4',
bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5v3',
up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',check:'M5 12l5 5 9-10',edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',close:'M6 6l12 12M6 18 18 6'}
const i=k=>`<svg aria-hidden="true" class="${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='menu'?3.7:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const tabs=['行李箱','隨身包','前一晚','當天早上'], groups=['衣物','盥洗用品','充電','其他','隨身包','前一天晚上準備','當天早上準備'], icons=['shirt','wash','bolt','box','bag','moon','rise']
const data=[
'上衣 褲子 內褲 襪子 鞋子 /拖鞋 /其他鞋 睡衣 皮帶',
'刮鬍刀 洗面乳 牙刷牙膏 保養 小護士 髮乳 定型液 除臭 洗髮 洗澡',
'手機 手錶 行動電源 耳機 電腦 相機',
'備用眼鏡 香水 藥品 /胃藥 /止瀉 /暈車藥 /退燒止痛 衛生紙 口罩',
'護照 護照套 錢包 /外幣 /台幣 /信用卡 /健保卡 /身分證 /駕照 /護身符 酒精 中藥 水壺 雨傘 行動電源＆線 衛生紙 耳機 生薑舒緩油 外套 相機 電腦',
'剪指甲 充電 /手機 /手錶 /刮鬍刀 /行動電源 /耳機',
'刮鬍子 把刮鬍刀放進行李箱 抓頭髮 把髮乳、定型液放進行李箱 牙刷 戴手錶 充電器 /Apple_Watch_充電器 /電腦充電器 /快充頭 香水 口罩 戒指 家門卡 鑰匙 電腦 確認護照']
const items=data.flatMap((line,g)=>{
 let parent
 return line.split(' ').map((word,j)=>{
 const id=g+'-'+j,p=word.startsWith('/')?parent:null,n=word.replace('/','').replaceAll('_',' ')
 if(!p)parent=id
 const flag=['護照','護照套','外幣','確認護照'].includes(n)?'abroad':n.startsWith('電腦')?'pc':n==='相機'?'cam':n==='其他鞋'?'shoe':null
 return {id,g,n,p,flag}
 })
})
const key='pack-v1'
let s={days:3,abroad:true,winter:false,pc:true,cam:true,shoe:true,done:{},skip:{},qty:{},items},tab=0,only=false,compact=false,edit=false,fold={},timer
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{}
const find=id=>s.items.find(x=>x.id===id),kids=x=>s.items.filter(y=>y.p===x.id)
const auto=x=>[s.days-1,Math.floor((s.days-1)/2),s.days-1,s.days-1,,,,1][x.g===0?Number(x.id.split('-')[1]):-1]
const qty=x=>s.qty[x.id]??auto(x)
const active=x=>!s.skip[x.id]&&qty(x)!==0&&(!x.flag||s[x.flag])&&(!x.p||active(find(x.p)))
const children=x=>kids(x).filter(active)
const done=x=>children(x).length?children(x).every(done):!!s.done[x.id]
const tasks=()=>s.items.filter(x=>active(x)&&!children(x).length)
function mark(x,v){s.done[x.id]=v;children(x).forEach(y=>mark(y,v));if(x.p)s.done[x.p]=false}
const btn=(a,label,html,extra='')=>`<button data-a="${a}" aria-label="${esc(label)}" ${extra}>${html}</button>`
const toggle=(k,v,icon,t)=>btn(k+':'+Number(v),t,i(icon)+t,`aria-pressed="${s[k]===v}"`)
const pair=(k,a,b,c,d)=>`<div class="pair">${toggle(k,false,a,b)}${toggle(k,true,c,d)}</div>`
const arrow=v=>i(v?'down':'up')
$('header button').insertAdjacentHTML('afterbegin',i('reset'))
$('[data-a=menu]').innerHTML=i('menu')
function render(){
 document.body.classList.toggle('winter',s.winter)
 const all=tasks(),count=all.filter(done).length,pct=all.length?Math.floor(count*100/all.length):0
 const days=`<b>${s.days}</b> 天 <b>${s.days-1}</b> 夜`
 $('#trip').innerHTML=`<div class="hero"><div class="art"></div><div class="progress"><strong>${pct===100?'打包完成':'打包進度'}</strong><div><b>${pct}%</b> <span>${count} / ${all.length} 項</span></div><div class="track"><div style="width:${pct}%"></div></div></div></div>
 <div class="settings ${compact?'compact':''}">${compact?btn('compact','展開旅行設定',(s.abroad?'國外':'國內')+' · '+days+' · '+(s.winter?'冬天':'夏天')+arrow(true)):`
 ${pair('abroad','home','國內','plane','國外')}
 <div class="days">${btn('less','減少天數',i('minus'),s.days<=2?'disabled':'')}<span>${days}</span>${btn('more','增加天數',i('plus'))}</div>
 ${pair('winter','sun','夏天','snow','冬天')}
 <div class="extras">${['pc','cam','shoe'].map((k,j)=>toggle(k,true,k,['電腦','相機','其他鞋'][j])).join('')}</div>
 ${btn('compact','收合旅行設定',arrow(false))}`}</div>`
 $('nav').innerHTML=`<div class="tabs">${tabs.map((t,j)=>btn('tab:'+j,t,i(['case','bag','moon','rise'][j])+t,`aria-pressed="${tab===j}"`)).join('')}</div><small class="summary">${count} / ${all.length} 項 · ${pct}%</small>`+(edit?btn('edit','完成編輯','完成編輯'):btn('only','只看未完成','<em></em>只看未完成',`aria-pressed="${only}"`))
 const gl=tab?[tab+3]:[0,1,2,3]
 $('#list').className=tab?'single':''
 $('#list').innerHTML=gl.map(g=>{
 const a=all.filter(x=>x.g===g),num=a.filter(done).length
 const rows=s.items.filter(x=>x.g===g&&(edit||active(x)&&(!only||!done(x))||!only&&auto(x)!=null&&qty(x)===0&&!s.skip[x.id]))
 if(!rows.length&&!edit)return ''
 const label=num===a.length?'取消全選':'全選'
 const bulk=edit||!a.length?'':btn('bulk:'+g,label+groups[g],label,'class="bulk"')
 return `<article><div class="group-head">${btn('fold:'+g,groups[g],'<span class="badge">'+i(icons[g])+'</span>'+groups[g]+'<small>'+num+' / '+a.length+'</small>'+arrow(fold[g]),'aria-expanded="'+!fold[g]+'"')}${bulk}</div>${fold[g]?'':rows.map(row).join('')+(edit?btn('add:'+g,'新增品項',i('plus')+'新增品項'):'')}</article>`
 }).join('')||'<p>這個分類沒有待辦項目</p>'
}
function row(x){
 const {n,id,p}=x,q=qty(x),ok=done(x),mixed=!ok&&children(x).some(done)
 const title=esc(n)+(['0-0','0-1'].includes(id)?'<small>'+(s.winter?'厚款':'薄款')+'</small>':'')
 const check=`<span class="check">${ok?i('check'):mixed?i('minus'):''}</span>`
 return `<div class="row ${p?'child':''} ${ok?'done':''} ${active(x)?'':'off'} ${['4-0','6-16'].includes(id)?'important':''}" data-id="${id}">${edit?btn('modify:'+id,n,'<span>'+title+'</span>'+i('edit')):btn('mark:'+id,n,check+'<span>'+title+'</span>',q===0?'disabled':`role="checkbox" aria-checked="${mixed?'mixed':ok}"`)+(q!=null?`<div class="qty">${btn('dec:'+id,'減少'+n,i('minus'),q?'':'disabled')}${q}${btn('inc:'+id,'增加'+n,i('plus'))}</div>`:'')+btn('skip:'+id,'這次不帶'+n,i('close'))}</div>`
}
const modal=$('dialog')
function show(t,body){
 modal.innerHTML='<h2>'+t+btn('cancel','關閉',i('close'))+'</h2>'+body
 modal.showModal()
}
function notify(t,a){
 clearTimeout(timer)
 $('#toast').innerHTML=t+(a?btn(a,'復原','復原'):'')
 timer=setTimeout(()=>$('#toast').innerHTML='',4000)
}
function update(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{notify('無法儲存，請確認瀏覽器設定')}
 render()
}
function action(cmd){
 const [a,id]=cmd.split(':'),x=find(id)
 modal.close()
 switch(a){
 case 'cancel':return
 case 'menu':{
 const skipped=s.items.filter(y=>s.skip[y.id])
 return show('清單選項',btn('edit','編輯清單',edit?'完成編輯':'編輯清單')+(skipped.length?'<h3>這次不帶</h3>'+skipped.map(y=>btn('restore:'+y.id,y.n,groups[y.g]+' · '+esc(y.n)+'<small>復原</small>')).join(''):''))
 }
 case 'edit':edit=!edit;only=false;fold={};break
 case 'modify':case 'add':
 show(x?'編輯品項':'新增品項',`<form><input autofocus required maxlength="60" aria-label="品項名稱" placeholder="品項名稱" value="${esc(x?.n||'')}"><button class="primary">儲存</button></form>`+(x?btn('remove:'+id,'刪除品項','刪除品項'):''))
 $('form').onsubmit=e=>{
 e.preventDefault()
 const n=$('input').value.trim()
 if(!n)return
 if(x)x.n=n
 else s.items.push({g:+id,id:'custom'+Date.now(),n})
 modal.close();update()
 };return
 case 'remove':return show('刪除「'+esc(x.n)+'」？',(kids(x).length?'<p>底下的子項目也會一併刪除。</p>':'')+btn('delete:'+id,'確認刪除','確認刪除'))
 case 'delete':s.items=s.items.filter(y=>y!==x&&y.p!==id);break
 case 'reset':return show('重置打包進度？','<p>清除勾選、手動數量和「這次不帶」，保留旅行設定與自訂清單。</p>'+btn('clear','確認重置','確認重置','class="primary"'))
 case 'clear':s.done={};s.skip={};s.qty={};edit=only=compact=false;tab=0;fold={};$('#toast').innerHTML='';break
 case 'compact':compact=!compact;break
 case 'more':case 'less':
 const previous=s.items.map(qty)
 s.days+=a==='more'?1:-1
 s.items.forEach((y,j)=>{if(qty(y)>previous[j])s.done[y.id]=false})
 break
 case 'pc':case 'cam':case 'shoe':s[a]=!s[a];break
 case 'abroad':case 'winter':s[a]=!!+id;break
 case 'inc':case 'dec':s.qty[id]=qty(x)+(a==='inc'?1:-1);if(a==='inc'||!s.qty[id])s.done[id]=false;break
 case 'tab':tab=+id;break
 case 'fold':fold[id]=!fold[id];break
 case 'only':only=!only;break
 case 'bulk':{
 const visible=tasks().filter(y=>y.g===Number(id))
 const select=!visible.every(done)
 visible.forEach(y=>mark(y,select))
 break
 }
 case 'mark':mark(x,!done(x));break
 case 'skip':s.skip[id]=true;notify('這次不帶 '+esc(x.n),'restore:'+id);break
 case 'restore':delete s.skip[id];$('#toast').innerHTML='';break
 default:return
 }
 update()
 if(a==='tab'&&$('nav').getBoundingClientRect().top<=1)$('nav').scrollIntoView()
}
let start,block=0
document.addEventListener('touchstart',e=>{
 const row=e.target.closest('.row')
 start=!edit&&row?[row,e.touches[0]]:null
},{passive:true})
document.addEventListener('touchend',e=>{
 if(!start)return
 const [row,t]=start,end=e.changedTouches[0]
 if(t.clientX-end.clientX>65&&Math.abs(t.clientY-end.clientY)<38){block=Date.now()+300;action('skip:'+row.dataset.id)}
 start=null
})
document.addEventListener('click',e=>{
 if(Date.now()<block)return
 const b=e.target.closest('[data-a]')
 if(!b)return
 const a=b.dataset.a
 action(a)
 if(e.detail===0&&!modal.open)document.querySelector('[data-a="'+a+'"]')?.focus({preventScroll:true})
})
render()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js')
