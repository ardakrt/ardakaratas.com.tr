import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';
import type {createDesk} from './deskScene';
import type {Language,Theme} from '../types';

const posters={
  tr:{dark:import.meta.env.BASE_URL+'desk-dark.png',light:import.meta.env.BASE_URL+'desk-light.png'},
  en:{dark:import.meta.env.BASE_URL+'desk-en-dark.png',light:import.meta.env.BASE_URL+'desk-en-light.png'}
};
type Props={theme:Theme;lang:Language;project:string};
export function Desk({theme,lang,project}:Props){
  const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [fallback,setFallback]=useState(false);
  const canvas=useRef<HTMLCanvasElement>(null);
  const scene=useRef<ReturnType<typeof createDesk>|null>(null);
  const current=project||'linkten';
  const tr=lang==='tr';
  const title=tr?'Çalışma masam':'My desk';
  const hint=tr?'Tekerlekle veya +/− ile yakınlığı ayarla. Sürükleyerek döndür. Çift tıkla veya Home ile sıfırla.':'Scroll or press +/− to zoom. Drag to rotate. Double-click or press Home to reset.';
  const playLabel=paused?(tr?'Kaydı oynat':'Play video'):(tr?'Kaydı duraklat':'Pause video');
  const options=useRef({dark:theme==='dark',project:current,paused,lang});
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    let disposed=false;
    const connection=(navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string}}).connection;
    if(connection?.saveData||['slow-2g','2g'].includes(connection?.effectiveType||'')){
      setFallback(true);
      return;
    }
    let start=0;
    const load=async()=>{
      const el=canvas.current;
      if(disposed||!el)return;
      try{
        // Use the same context as WebGLRenderer, without allocating a probe canvas.
        if(!el.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})){
          setFallback(true);
          return;
        }
        const {createDesk}=await import('./deskScene');
        if(disposed||canvas.current!==el)return;
        scene.current=createDesk(el,options.current,()=>{if(!disposed)setReady(true)});
      }catch(error){
        console.warn('WebGL',error);
        if(!disposed)setFallback(true);
      }
    };
    const schedule=()=>{
      const delay=matchMedia('(prefers-reduced-motion:reduce)').matches?0:440;
      start=window.setTimeout(load,delay);
    };
    const observer=window.IntersectionObserver?new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        observer?.disconnect();
        schedule();
      }
    }):null;
    if(observer&&canvas.current)observer.observe(canvas.current);
    else schedule();
    return ()=>{disposed=true;observer?.disconnect();clearTimeout(start);scene.current?.dispose();scene.current=null;};
  },[]);
  useLayoutEffect(()=>{
    options.current={dark:theme==='dark',project:current,paused,lang};
    scene.current?.update(options.current);
  },[theme,current,paused,lang]);
  useEffect(()=>{
    const pref=matchMedia('(prefers-reduced-motion: reduce)');
    const stop=()=>{if(pref.matches)setPaused(true);};
    pref.addEventListener('change',stop);
    return ()=>pref.removeEventListener('change',stop);
  },[]);
  const key=(e:React.KeyboardEvent)=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='+'||e.key==='='||e.key==='-'){
      e.preventDefault();scene.current?.zoom(e.key==='-'?1/1.2:1.2);
    }
    const axis:Record<string,[number,number]>={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.11],ArrowDown:[0,-.11]};
    if(axis[e.key]){e.preventDefault();scene.current?.rotate(...axis[e.key]);}
    if(e.key==='Home'){e.preventDefault();scene.current?.reset();}
  };
  return <>
    <div className="desk-inline" data-ready={ready}>
      <img alt={fallback?title:''} src={posters[lang][theme]} draggable={false}/>
      {!fallback&&<canvas ref={canvas} role="img" aria-label={title+'. '+hint} title={hint} tabIndex={ready?0:-1}
          onKeyDown={key} onDoubleClick={()=>scene.current?.reset()}/>}
    </div>
    {ready && current==='linkten' && <div className="desk-play">
      <button type="button" aria-label={playLabel} title={playLabel} onClick={()=>setPaused(p=>!p)}>
        {paused?<Play size={14}/>:<Pause size={14}/>}
      </button>
    </div>}
  </>;
}
