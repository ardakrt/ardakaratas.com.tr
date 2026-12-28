import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {ArrowUpRight,CornerDownLeft,Search,X} from 'lucide-react';
import type {CommandItem,Language} from '../types';
import './CommandPalette.css';
import {onLogoLoad} from './logoSurface';

interface Props{
  open:boolean;
  onOpen:()=>void;
  onClose:()=>void;
  items:CommandItem[];
  lang:Language;
}

const fold=(value:string)=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');

export function CommandPalette({open,onOpen,onClose,items,lang}:Props){
  const [query,setQuery]=useState('');
  const [index,setIndex]=useState(0);
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const input=useRef<HTMLInputElement>(null);
  const tr=lang==='tr';
  const title=tr?'Sitede ara':'Search site';
  const shortcut=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K';
  const results=useMemo(()=>{
    const words=fold(query.trim()).split(/\s+/).filter(Boolean);
    const entries=items.map(item=>{
      const name=fold(item.label);
      const text=fold([item.label,item.group,item.hint,...(item.keywords||[])].join(' '));
      return {item,score:words.length===0?0:name.startsWith(words.join(' '))?3:words.every(w=>name.includes(w))?2:words.every(w=>text.includes(w))?1:-1};
    }).filter(entry=>entry.score>=0);
    const groups=new Map<string,CommandItem[]>();
    for(const {item} of entries.sort((a,b)=>b.score-a.score)){
      if(!groups.has(item.group))groups.set(item.group,[]);
      groups.get(item.group)!.push(item);
    }
    return [...groups.values()].flat();
  },[items,query]);
  const active=Math.min(index,results.length-1);
  useLayoutEffect(()=>{
    if(open)input.current?.focus({preventScroll:true});
    else{setQuery('');setIndex(0)}
  },[open]);
  useEffect(()=>{
    if(!open)return;
    const away=(e:Event)=>{if(!root.current?.contains(e.target as Node))onClose()};
    document.addEventListener('pointerdown',away);
    document.addEventListener('focusin',away);
    return ()=>{document.removeEventListener('pointerdown',away);document.removeEventListener('focusin',away)};
  },[open,onClose]);
  function dismiss(){
    onClose();
    requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}));
  }
  function select(item:CommandItem){
    onClose();
    item.action();
  }
  function keyboard(e:React.KeyboardEvent){
    if(e.nativeEvent.isComposing)return;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismiss();return}
    if(e.target!==input.current||!results.length)return;
    if(e.key==='Enter'){e.preventDefault();select(results[active]);return}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const next=(active+(e.key==='ArrowDown'?1:-1)+results.length)%results.length;
      setIndex(next);
      document.getElementById('result-'+next)?.scrollIntoView({block:'nearest'});
    }
  }
  return <div className="finder" ref={root} onKeyDown={keyboard}>
    <button ref={trigger} className="find-trigger" title={title} aria-expanded={open}
      aria-keyshortcuts="Control+k Meta+k" aria-haspopup="listbox" onClick={onOpen}>
      <Search size={16}/><span>{title}</span>{' '}<kbd>{shortcut}</kbd>
    </button>
    {open&&<>
      <div className="find-input">
        <Search size={19}/>
        <input ref={input} role="combobox" aria-label={title} aria-expanded="true" aria-controls="search-options"
          aria-autocomplete="list" aria-activedescendant={active>=0?'result-'+active:undefined}
          value={query} autoComplete="off" autoCorrect="off" spellCheck={false}
          placeholder={tr?'Proje veya uygulama ara…':'Search projects or apps…'}
          onChange={e=>{setQuery(e.target.value);setIndex(0);document.getElementById('search-options')?.scrollTo(0,0)}}/>
        <button onClick={dismiss} aria-label={tr?'Aramayı kapat':'Close search'}><X size={18}/></button>
      </div>
      <div className="find-panel">
        <div className="find-list" id="search-options" role="listbox" aria-label={tr?'Arama sonuçları':'Search results'}>
          {!results.length&&<p className="find-empty" role="status">{tr?'Sonuç bulunamadı. Başka bir kelime dene.':'No results. Try another keyword.'}</p>}
          {results.map((item,i)=>{
            const Icon=item.icon;
            return <React.Fragment key={item.id}>
              {results[i-1]?.group!==item.group&&<div className="find-group" aria-hidden="true">{item.group}</div>}
              <div role="option" aria-selected={i===active}
                className="find-row" id={'result-'+i} onPointerMove={e=>{if(e.pointerType==='mouse'&&active!==i)setIndex(i)}}
                onMouseDown={e=>e.preventDefault()} onClick={()=>select(item)}>
                <span className="find-icon">{item.image?<img src={item.image} onLoad={onLogoLoad} alt=""/>:<Icon size={17}/>}</span>
                <span className="find-name">{item.label}</span>
                {item.hint&&<span className="find-hint">{item.hint}</span>}
                <span className="find-go">{i===active?<CornerDownLeft size={15}/>:item.external?<ArrowUpRight size={15}/>:null}</span>
              </div>
            </React.Fragment>
          })}
        </div>
      </div>
    </>}
  </div>
}
