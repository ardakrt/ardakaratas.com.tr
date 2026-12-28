import React,{useLayoutEffect,useRef} from 'react';
import {mountArchive} from './archive.js';
import type {Theme,Language} from '../../types';

export function ArchivePage({data,failed,retry,lang,theme}:{data:unknown;failed:boolean;retry:()=>void;lang:Language;theme:Theme}){
 const host=useRef<HTMLDivElement>(null);
 const controller=useRef<ReturnType<typeof mountArchive>|null>(null);
 useLayoutEffect(()=>{
   const el=host.current!;
   const instance=mountArchive(el.shadowRoot||el.attachShadow({mode:'open'}),lang==='en');
   controller.current=instance;
   return ()=>{instance.dispose();controller.current=null};
 },[lang]);
 useLayoutEffect(()=>{controller.current?.update(data,failed,retry)},[lang,data,failed,retry]);
 return <div ref={host} className={'archive-body '+theme}/>;
}
