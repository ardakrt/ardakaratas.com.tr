import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {pageLinks,englishMeta} from './pageMeta';
import type {Plugin} from 'vite';
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Build English landing documents for link previews that never execute JavaScript.
function englishPages():Plugin {
  return {name:'english-pages',apply:'build',writeBundle({dir}){
    if(!dir)return;
    for(const archive of [false,true]){
      const file=path.join(dir,archive?'paylasimlar.html':'index.html');
      const links=pageLinks(archive), data=englishMeta(archive);
      const alternates=Object.entries({...links,'x-default':links.tr}).map(([lang,url])=>
        '<link rel="alternate" hreflang="'+lang+'" href="'+url+'">').join('\n');
      const original=readFileSync(file,'utf8').replace('</head>',alternates+'\n</head>');
      writeFileSync(file,original);
      const out=path.join(dir,archive?'en/paylasimlar':'en');
      mkdirSync(out,{recursive:true});
      const tags:Record<string,string>={description:data.description,'og:locale':'en_US'};
      for(const prefix of ['og:','twitter:']){
        tags[prefix+'title']=data.title;
        tags[prefix+'description']=data.description;
        tags[prefix+'image:alt']=data.alt;
        tags[prefix+'url']=links.en;
        tags[prefix+'image']='https://ardakaratas.com.tr/'+(archive?'arsiv-paylasim-en.png':'arda-masa-v2-en.png');
      }
      const head=Object.entries(tags).map(([key,value])=>'<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+value+'">').join('\n');
      const localized=original.replace('<html lang="tr"','<html lang="en"')
        .replace(/<title>.*?<\/title>/,'<title>'+data.title+'</title>')
        .replace(/<link rel="canonical"[^>]+>/,'<link rel="canonical" href="'+links.en+'">')
        .replace(/<meta (?:property|name)="([^"]+)"[^>]*>/g,(tag,key)=>Object.hasOwn(tags,key)?'':tag)
        .replace('</head>',head+'\n</head>');
      writeFileSync(path.join(out,'index.html'),localized);
    }
  }};
}

export default defineConfig({
  build: {rollupOptions:{input:['index.html','paylasimlar.html']}},
  server: {
    port: 3000,
    host: '127.0.0.1',
  },
  plugins: [react(), tailwindcss(),englishPages()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
