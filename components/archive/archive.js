import {record} from '../../data/site';
import {localCard} from './locale.js'
import {applyLogoSurface} from '../logoSurface'
import {newestFirst,platforms,sharedAt} from './sharing'
import platformSymbols from '../platforms.svg?raw'
import {archivePath,isArchivePath} from '../../archivePath'
import markup from './markup.html?raw'
import styles from './archive.css?inline'
export function mountArchive(root,english){
 const abort=new AbortController()
 const signal=abort.signal
 const listen=(name,fn)=>document.addEventListener(name,fn,{signal})
 root.addEventListener('load', e=>{
   if(e.target.matches('img.logo, image[data-slot]'))applyLogoSurface(e.target)
 },{capture:true,signal})
 root.innerHTML='<style>'+styles+'</style>'+platformSymbols+markup

const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],icon=id=>'<svg class="i" aria-hidden="true"><use href="#'+id+'"/></svg>';
const apps=[],byId=new Map();let publicPage=false;
if(english){

 $('.copy h1').innerHTML='My finds'
 $('.copy p').textContent='Apps I share on X and projects I build.'
 $('#q').placeholder='Filter this archive…'
 $('.empty button').textContent='Show all'

 const names={'Uygulama ara':'Search apps','Aramayı temizle':'Clear search','Kart görünümü':'Grid view','Liste görünümü':'List view','Görünüm':'View','Tam ekran görsel':'Full screen image','Görseli kapat':'Close image','Klasördeki uygulamalar':'Apps in the folder','Arşiv filtreleri':'Archive filters'}
 $$('[aria-label]').forEach(el=>{const label=names[el.getAttribute('aria-label')];if(label)el.setAttribute('aria-label',label)})
}
const filters=english?['All','My projects','Music','Video','Tools','Saved']:['Tümü','Projelerim','Müzik','Video','Araçlar','Kaydedilenler'],orders=english?['Newest first','A to Z','Z to A','Recommended']:['En son paylaşılan','A’dan Z’ye','Z’den A’ya','Önerilen'];
const grid=$('.grid'),q=$('#q'),modal=$('dialog'),empty=$('.empty');
const get=(key,d)=>{try{return JSON.parse(localStorage.getItem('ax_'+key))??d}catch{return d}};
function put(key,val){try{localStorage.setItem('ax_'+key,JSON.stringify(val));return true}catch{return false}}
let saves=new Set([].concat(get('saves',[]))),mode=get('list',false)?1:0,which=0,sort=0,timer,lastTile;
const normal=t=>t.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function notify(msg){let t=$('.toast');clearTimeout(timer);t.textContent=msg;t.hidden=false;timer=setTimeout(()=>t.hidden=true,2300)}

$('.tabs').innerHTML=filters.map((f,i)=>'<button class="tab" aria-pressed="false">'+(i===5?icon('save'):'')+f+'</button>').join('');
function saveButton(a){let ok=saves.has(a.id);return '<button class="save circle" aria-label="'+a.name+' '+(ok?(english?'remove bookmark':'kaydını kaldır'):(english?'save':'kaydet'))+'" aria-pressed="'+ok+'" title="'+(ok?(english?'Remove bookmark':'Kaydı kaldır'):(english?'Save':'Kaydet'))+'">'+icon('save')+'</button>'}
function logo(a){return '<img class="logo" width="51" height="51" alt="" src="'+a.img+'">'}
function isRecent(a,now=Date.now()){
 return a.sharedAt>0 && a.sharedAt<=now && now-a.sharedAt<7*86400000
}
function card(a){return '<article class="card" data-id="'+a.id+'"><div class="cardtop">'+logo(a)+'<div><h2><button class="peek" aria-label="'+a.name+''+(english?' details':' ayrıntıları')+'">'+a.name+'</button></h2><span class="kind">'+a.category+(isRecent(a)?'<span class="newTag">'+(english?'New':'Yeni')+'</span>':'')+'</span></div></div>'+saveButton(a)+'<p class="blurb">'+a.desc+'</p><div class="meta"><span class="icons" title="'+a.os.map(k=>platforms[k]).join(', ')+'"><span class="sr">'+a.os.map(k=>platforms[k]).join(', ')+'</span>'+a.os.map(icon).join('')+'</span><span class="go">'+(english?'View':'İncele')+' '+icon('go')+'</span></div></article>'}
function render(){
 const query=normal(q.value.trim()).split(/\s+/);
 let subset=apps.filter(a=>{let cats=[true,a.mine,a.category===filters[2],a.category==='Video',![filters[2],'Video'].includes(a.category),saves.has(a.id)];
 let terms=normal([a.name,a.category,a.desc,a.repo,...a.os.map(o=>platforms[o]),a.tweet?'x twitter':'',a.repo?'açık kaynak open source github':''].join(' '));const compatible=!os||(os==='device'?a.os.includes(detected)||a.os.includes('web'):a.os.includes(os));return cats[which]&&compatible&&query.every(x=>terms.includes(x))});
 const search=normal(q.value.trim())
 const score=a=>{const name=normal(a.name);return name===search?0:name.startsWith(search)?1:name.includes(search)?2:3}
 if(sort===0)subset.sort(newestFirst)
 else if(sort===1||sort===2)subset.sort((a,b)=>(sort===1?1:-1)*a.name.localeCompare(b.name,english?'en':'tr'));
 if(search)subset.sort((a,b)=>score(a)-score(b))
 grid.innerHTML=subset.map(card).join('');grid.classList.toggle('list',!!mode);
 $$('.tab').forEach((e,i)=>e.setAttribute('aria-pressed',i===which));
 $$('.view button').forEach((e,i)=>e.setAttribute('aria-pressed',i===mode));
 $('#count').textContent=subset.length+(english?(subset.length===1?' app shown':' apps shown'):' uygulama gösteriliyor');$('#clear').hidden=!q.value;$('kbd').hidden=!!q.value;
 empty.hidden=subset.length>0;
 if(!subset.length){let none=which===5&&saves.size===0;$('.empty h2').textContent=none?(english?'No bookmarks yet':'Henüz kayıt yok'):(english?'No matching apps':'Uygulama bulunamadı');$('.empty p').textContent=none?(english?'Use the bookmark icon on an app to save it in this browser.':'Karttaki yer işaretiyle uygulamaları bu tarayıcıya kaydedebilirsin.'):(english?'Try another name, category or platform.':'Başka bir isim, kategori veya platform dene.')}
}
function updateSort(){$('.sortBtn span').textContent=orders[sort];$('#order').innerHTML=orders.map((t,i)=>'<button data-sort="'+i+'">'+t+(i===sort?icon('check'):'')+'</button>').join('')}
function menu(open){$('#order').hidden=!open;$('.sortBtn').setAttribute('aria-expanded',open)}
$('.sortBtn').onclick=()=>menu($('#order').hidden);
$('#order').onclick=e=>{let btn=e.target.closest('button');if(!btn)return;sort=Number(btn.dataset.sort);menu(false);updateSort();render();$('.sortBtn').focus()};
listen('click',e=>{if(!e.composedPath()[0].closest('.sort'))menu(false)});
listen('focusin',e=>{if(!e.composedPath()[0].closest('.sort'))menu(false)});
$$('.tab').forEach((b,i)=>b.onclick=()=>{which=i;render();b.scrollIntoView({block:'nearest',inline:'nearest'})});
$$('.view button').forEach((b,i)=>b.onclick=()=>{mode=i;put('list',!!i);render()});
q.oninput=render;$('#clear').onclick=()=>{q.value='';q.focus();render()};$('.empty button').onclick=resetFilters;
function resetFilters(){q.value='';which=0;os='';drawSystems();render();$('.tabs').scrollLeft=0;$('.tab').focus()}
listen('keydown',e=>{if(modal.open||document.querySelector('.find-input'))return;if(e.key==='Escape'&&!$('#order').hidden){menu(false);$('.sortBtn').focus()}if(e.key==='/'&&root.activeElement!==q&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();q.focus()}});
function external(txt,src,ic,cls=''){return '<a class="act '+cls+'" href="'+src+'" target="_blank" rel="noopener noreferrer">'+icon(ic)+txt+'</a>'}
const systems=$('#systems'), platform=$('#platform')
let os='',activeId='',lastSession='',visitor=''
const detected=(()=>{
 const ua=navigator.userAgent
 if(/Android/i.test(ua))return 'android'
 if(/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))return 'web'
 if(/Windows/i.test(ua))return 'win'
 if(/Macintosh/i.test(ua))return 'mac'
 if(/Linux/i.test(ua))return 'linux'
 return 'web'
})()
function systemMenu(open){
 systems.hidden=!open
 platform.setAttribute('aria-expanded',String(open))
}
function drawSystems(){
 const names={'':'Platform',device:(english?'My device':'Cihazıma uygun'),...platforms}
 platform.innerHTML=icon(os && os!=='device'?os:'devices')+'<span>'+names[os]+'</span>'+icon('down')
 platform.classList.toggle('active',!!os)
 systems.innerHTML=Object.entries(names).map(([key,name])=>'<button class="'+key+'" data-system="'+key+'" aria-pressed="'+(os===key)+'">'+icon(key && key!=='device'?key:'devices')+(key?name:(english?'All platforms':'Tüm platformlar'))+(os===key?icon('check'):'')+'</button>').join('')
}
platform.onclick=()=>{menu(false);systemMenu(systems.hidden)}
systems.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 os=b.dataset.system;systemMenu(false);drawSystems();render();platform.focus()
}
for(const type of ['click','focusin'])listen(type,e=>{if(!e.composedPath()[0].closest('.platformMenu'))systemMenu(false)})
listen('keydown',e=>{if(e.key==='Escape'&&!systems.hidden){systemMenu(false);platform.focus()}})
drawSystems()
function track(kind,card=''){
 if(kind!=='visit'&&!get('optOut',false))record('archive',kind,card)
 if(!publicPage||get('optOut',false)||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 try{
  const day=new Date(Date.now()+10800000).toISOString().slice(0,10)
  if(lastSession!==day){
   const prev=get('browser',{})||{}
   visitor=prev.day===day&&/^[a-f0-9]{32}$/.test(prev.key)?prev.key:Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
   put('browser',{day,key:visitor});lastSession=day
  }
  const ref=document.referrer?new URL(document.referrer).hostname:''
  const campaign=new URLSearchParams(location.search).get('utm_source')||''
  const source=/(^|\.)(t\.co|x\.com|twitter\.com)$/i.test(ref)||/^(x|twitter)$/i.test(campaign)?'x':'other'
  fetch('/x/event',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify({kind,card,source,visitor})}).catch(()=>{})
 }catch{}
}
function enableCounters(enabled){
 publicPage=enabled
 const opt=$('#privacyOpt')
 opt.parentElement.hidden=!enabled
 if(!enabled)return
 opt.nextElementSibling.textContent=english?'Exclude my visits from anonymous stats':'Ziyaretlerimi anonim istatistiklere katma'
 opt.checked=get('optOut',false)||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'
 opt.disabled=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'
 opt.onchange=()=>{
  if(!put('optOut',opt.checked))notify('Tercih kaydedilemedi.')
  if(opt.checked){visitor='';lastSession='';put('browser',null)}
 }
}
const viewer=$('#viewer')
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target.tagName==='IMG'){const zoom=viewer.classList.toggle('zoom')
 e.target.setAttribute('aria-pressed',String(zoom))
 if(zoom&&e.target.dataset.full){e.target.src=e.target.dataset.full;delete e.target.dataset.full}
 viewer.scrollTo(0,0)}}
viewer.onclose=()=>{viewer.classList.remove('zoom');viewer.querySelector('img')?.remove()}
function showShot(a){
 const img=new Image()
 img.alt=a.name+(english?' screenshot':' ekran görüntüsü');img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-pressed','false')
 img.setAttribute('aria-label',img.alt+(english?' · Zoom':' · Yakınlaştır'))
 img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
 img.onerror=()=>{if(img.dataset.full){img.src=img.dataset.full;delete img.dataset.full;return}
 if(img.isConnected&&viewer.open){viewer.close();$('.shareStatus').textContent=(english?'Unable to load image.':'Görsel yüklenemedi.')}}
 const preview=a.thumb&&a.thumb!==a.shot&&/\/(aeri|smooth)-shot\.webp$/.test(a.shot)
 if(preview)img.dataset.full=a.shot
 img.src=preview?a.thumb:a.shot
 viewer.append(img)
 viewer.showModal()
}
function openCard(id,from){
 if(!apps.some(a=>a.id===id))return
 lastTile=from
 try{history.pushState({archiveItem:true},'','#'+id);route()}catch{location.hash=id}
}
function cardFocus(id){
 return Array.from(grid.children).find(card=>card.dataset.id===id)?.querySelector('.peek')
}
function route(){
 const a=isArchivePath(location.pathname) && apps.find(x=>x.id===location.hash.slice(1))
 if(!a){if(activeId&&!lastTile?.isConnected)lastTile=cardFocus(activeId);activeId='';if(viewer.open)viewer.close();if(modal.open){modal.close();restoreFocus()}return}
 if(activeId===a.id&&modal.open){
   $('.detail .summary').innerHTML=a.desc // escaped in update()
   return
 }
 if(activeId&&activeId!==a.id)lastTile=cardFocus(a.id)
 activeId=a.id
 const repo='https://github.com/'+a.repo
 const m=a.github||{}
 const release=m.release&&a.repo
 const links=(a.web?external((english?'Website':'Siteyi aç'),a.web,'web','primary'):'')+
  (release?external((english?'Releases':'Sürümler'),repo+'/releases','release',a.web?'':'primary'):'')+
  (a.repo?external('GitHub',repo,'gh',a.web||release?'':'primary'):'')+
  (a.tweet?external((english?'X post':'Gönderi'),'https://x.com/ardkaratas/status/'+a.tweet,'x'):'')
 const facts=[]
 if(Number.isInteger(m.stars))facts.push('<span class="stars">'+icon('star')+m.stars.toLocaleString((english?'en-US':'tr-TR'))+''+(english?(m.stars===1?' star':' stars'):' yıldız')+'</span>')
 if(m.license)facts.push('<span>'+(english?'License · ':'Lisans · ')+''+esc(m.license)+'</span>')
 if(m.updated&&Number.isFinite(Date.parse(m.updated)))facts.push('<span>'+(english?'Updated · ':'Son güncelleme · ')+''+new Date(m.updated).toLocaleDateString((english?'en-US':'tr-TR'),{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/Istanbul'})+'</span>')
 if(release)facts.push('<span>'+(english?'Version · ':'Sürüm · ')+esc(m.release)+'</span>')
 const shot=a.shot?'<button class="enlarge" aria-label="'+(english?'Open full screen':'Görseli tam ekran aç')+'"><img class="shot" alt="'+a.name+''+(english?' screenshot':' ekran görüntüsü')+'" src="'+(a.thumb||a.shot)+'">'+icon('expand')+'</button>':''
 $('.detail').innerHTML='<div class="dialogtop"><div class="row">'+logo(a)+'<div><h2 id="detailTitle">'+a.name+'</h2><span class="kind">'+a.os.map(k=>platforms[k]).join(' · ')+'</span></div></div><button class="circle close" aria-label="'+(english?'Close':'Kapat')+'" autofocus>'+icon('close')+'</button></div>'+shot+'<p class="summary">'+a.desc+'</p>'+(facts.length?'<div class="facts">'+facts.join('')+'</div>':'')+'<div class="actions">'+links+'</div><div class="shareRow"><button id="copyUrl">'+icon('copy')+''+(english?'Copy link':'Bağlantıyı kopyala')+'</button><button id="shareUrl">'+icon('share')+''+(english?'Share':'Paylaş')+'</button><span class="shareStatus" role="status"></span><input aria-label="'+(english?'App link':'Uygulama bağlantısı')+'" class="copyFallback" readonly hidden></div>'
 const url='https://ardakaratas.com.tr'+(english?'/en/paylasimlar/':archivePath)+'#'+encodeURIComponent(a.id)
 const title=$('#detailTitle').textContent
 const copy=async()=>{
  try{await navigator.clipboard.writeText(url);$('.shareStatus').textContent=(english?'Copied':'Kopyalandı')}
  catch{const field=$('.copyFallback');field.value=url;field.hidden=false;field.focus();field.select();$('.shareStatus').textContent=(english?'Select and copy the link.':'Bağlantıyı seçip kopyala.')}
 }
 $('#copyUrl').onclick=copy
 $('#shareUrl').onclick=async()=>{
  if(navigator.share){
   try{await navigator.share({title,text:title+' · Arda Karataş',url});return}
   catch(e){if(e.name==='AbortError')return}
  }
  const box=$('.shareRow')
  if(!box.querySelector('a'))box.insertAdjacentHTML('beforeend',external(english?'Share on X':'X’te paylaş','https://twitter.com/intent/tweet?text='+encodeURIComponent(title)+'&url='+encodeURIComponent(url),'x'))
  box.querySelector('a').focus()
 }
 if(shot){
  $('.enlarge').onclick=()=>showShot(a)
  $('.shot').onerror=event=>{
   const img=event.currentTarget
   if(img.getAttribute('src')!==a.shot)img.src=a.shot
   else img.closest('button').hidden=true
  }
 }
 $$('.actions a').forEach(link=>link.onclick=()=>track('out',a.id))
 $('.close').onclick=closeDetail
 if(!modal.open)modal.showModal()
 document.body.style.overflow='hidden'
 modal.scrollTop=0;track('open',a.id)
}

function closeDetail(){if(history.state?.archiveItem)history.back();else{try{history.replaceState(null,'',location.href.split('#')[0]);route()}catch{location.hash=''}}}
modal.oncancel=e=>{e.preventDefault();closeDetail()};modal.onclick=e=>{if(e.target===modal)closeDetail()};
function restoreFocus(){
 if(!signal.aborted&&!modal.open){
 document.body.style.overflow=''
 const target=lastTile?.isConnected?lastTile:$('.tab')
 lastTile=null
 target?.focus({preventScroll:true})
 target?.scrollIntoView({block:'nearest',behavior:'instant'})
}}
window.addEventListener('hashchange',route,{signal})
window.addEventListener('popstate',route,{signal})
window.addEventListener('archive-route',route,{signal})
grid.onclick=e=>{let tile=e.target.closest('.card');if(!tile)return;let id=tile.dataset.id;
 if(e.target.closest('.save')){const ok=!saves.has(id);let index=[...grid.children].indexOf(tile);if(ok)saves.add(id);else saves.delete(id);
 let stored=put('saves',[...saves]);if(stored&&ok)track('save',id);render();if(e.detail===0)($$('.save')[Math.min(index,$$('.save').length-1)]||$('.empty button')).focus({preventScroll:true});notify(stored?(ok?(english?'Saved':'Kaydedildi'):(english?'Bookmark removed':'Kayıt kaldırıldı')):(english?'Changes apply only to this session':'Değişiklik sadece bu oturumda geçerli'));return}
 openCard(id,tile.querySelector('.peek'))
};
updateSort();
let last=''
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function drawFolder(ids,cards){
 root.querySelectorAll('.folderArt image[data-slot]').forEach(el=>{
  const key=ids?.[Number(el.dataset.slot)]
  const a=key && cards.find(c=>c.id===key)
  if(!a?.img || a.img.endsWith('/folder.svg')){
   el.previousElementSibling.setAttribute('fill','none')
   for(const attr of ['href','tabindex','role','aria-label'])el.removeAttribute(attr)
   el.onclick=el.onkeydown=null
   return
  }
  if(el.getAttribute('href')!==a.img){
   el.previousElementSibling.setAttribute('fill','none')
   el.setAttribute('href',a.img)
  }
  const label=document.createElement('span');label.innerHTML=a.name
  el.setAttribute('role','button');el.setAttribute('tabindex','0')
  el.setAttribute('aria-label',label.textContent+(english?' details':' uygulamasını aç'))
  el.onclick=()=>openCard(a.id,el)
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.onclick()}}
 })
}

function update(data,failed=false,retry=()=>{}){
 if(!data){
   $('.tools').inert=true
   $('.picture').classList.add('pending')
   grid.setAttribute('aria-busy',String(!failed))
   if(failed){
     grid.innerHTML=''
     empty.hidden=false
     $('.empty h2').textContent=english?'Couldn’t load the apps':'Uygulamalar yüklenemedi'
     $('.empty p').textContent=english?'Check your connection and try again.':'Bağlantını kontrol edip tekrar dene.'
     $('.empty button').textContent=english?'Retry':'Tekrar dene'
     $('.empty button').onclick=retry
   }else{
     empty.hidden=true
     grid.innerHTML='<div class="placeholder" aria-hidden="true"></div>'.repeat(8)
     grid.classList.toggle('list',!!mode)
     $('#count').textContent=english?'Loading apps':'Uygulamalar yükleniyor'
     $('.tab').setAttribute('aria-pressed','true')
     $$('.view button').forEach((e,i)=>e.setAttribute('aria-pressed',i===mode))
   }
   return
 }
 if(grid.hasAttribute('aria-busy')){
   grid.removeAttribute('aria-busy')
   $('.tools').inert=false
   $('.picture').classList.remove('pending')
   $('.empty button').textContent=english?'Show all':'Tümünü göster'
   $('.empty button').onclick=resetFilters
   grid.classList.add('loaded')
 }
 enableCounters(data.edge===true)
 const stamp=JSON.stringify(data)
 if(stamp===last){
   const now=Date.now()
   if([...grid.children].some(tile=>isRecent(byId.get(tile.dataset.id),now)!==!!tile.querySelector('.newTag')))render()
   return
 }
 apps.length=0;byId.clear()
 for(const item of data.cards){
   const card=localCard(item,english)
   for(const key of ['name','category','desc'])card[key]=esc(card[key]);
   card.sharedAt=sharedAt(card.tweet)
   apps.push(card);byId.set(card.id,card)
 }
 drawFolder(data.folder,apps);render()
 if(!last)track('visit')
 route();last=stamp;

}
const interval=setInterval(()=>{
 if(!document.hidden&&last&&[...grid.children].some(tile=>isRecent(byId.get(tile.dataset.id))!==!!tile.querySelector('.newTag')))render()
},60000)
return {update,dispose(){
 abort.abort()
 clearTimeout(timer)
 clearInterval(interval)
 document.body.style.overflow=''
 if(viewer.open)viewer.close()
 if(modal.open)modal.close()
}}
}
