import * as T from 'three';
import { model } from './deskModel';
import {surface} from './deskPaint';
import { PROJECTS } from '../data/portfolio';

import type {Language} from '../types';

type SceneOptions={dark:boolean;project:string;paused:boolean;lang:Language};
// Snapshots keep the monitor self-contained, including when the page shows this desk.
const screens={
  tr:{dark:import.meta.env.BASE_URL+'portfolio-tr-dark.png',light:import.meta.env.BASE_URL+'portfolio-tr-light.png'},
  en:{dark:import.meta.env.BASE_URL+'portfolio-en-dark.png',light:import.meta.env.BASE_URL+'portfolio-en-light.png'}
};
const clamp=T.MathUtils.clamp;
const defaultAz=-.245, defaultEl=.465;

export function createDesk(canvas:HTMLCanvasElement, options:SceneOptions, firstFrame:()=>void) {
  const renderer = new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-85,85,47,-47,.1,620);
  const {world,left,main,board,windowPlane,overlayMat}=model();
  scene.add(world);
  const sky=new T.HemisphereLight(0xeaefff,0x756e86,1.35);
  const light=new T.DirectionalLight(0xfff5eb,1.95);
  light.position.set(52,115,67);
  light.castShadow=true;
  Object.assign(light.shadow.camera,{left:-112,right:112,top:94,bottom:-94,near:.2,far:300});
  light.shadow.camera.updateProjectionMatrix();
  light.shadow.mapSize.set(1536,1536);
  light.shadow.bias=-.00025;
  light.shadow.normalBias=.055;
  light.shadow.intensity=.69;
  const rim=new T.DirectionalLight(0xb9ceff,1.2);
  rim.position.set(-70,52,-84);
  const edge=new T.DirectionalLight(0xefeaff,.52);
  edge.position.set(-37,16,58);
  const monitorLight=new T.PointLight(0x70a7ff,495,88,1.62);
  monitorLight.position.set(-14,19,-21);
  const reflection=new T.PointLight(0x70a7ff,185,65,1.6);
  reflection.position.set(9,15,-10);
  const deskLight=new T.PointLight(0x499cff,31,20,1.5);
  deskLight.position.set(-9,4,20);
  scene.add(sky,light,rim,edge,monitorLight,reflection,deskLight);
  const textures=new Map<string,T.Texture>();
  let disposed=false, visible=true, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let az=defaultAz,el=defaultEl,targetAz=az,targetEl=el;
  let frameId=0, last=0, opacity=0;
  let painted=false;
  let screenTimeout=false;
  const firstScreenTimer=window.setTimeout(()=>{screenTimeout=true;request()},3200);
  let width=0,height=0,previousProject='';
  const video=document.createElement('video');
  video.loop=true;video.defaultMuted=true;video.muted=true;video.playsInline=true;
  video.preload='auto';
  let filmLanguage:Language|undefined;
  function selectFilm(lang:Language){
    if(filmLanguage===lang)return;
    filmLanguage=lang;
    video.pause();
    textures.delete('linkten');
    if(overlayMat.map===movie){overlayMat.map=null;overlayMat.needsUpdate=true;opacity=0;}
    video.src=import.meta.env.BASE_URL+(lang==='en'?'linkten-demo-en.mp4':'linkten-demo.mp4');
    video.load();
  }
  const movie=new T.VideoTexture(video);
  movie.colorSpace=T.SRGBColorSpace;
  const sample=surface(42,24);
  const lightColor = new T.Color('#71a7ff'),targetColor=lightColor.clone();
  let luminance=.4, targetLuma=.4, lastSample=-1000, lastVideo=-1;
  function sampleScreen(image:CanvasImageSource) {
    sample.drawImage(image,0,0,42,24);
    const px=sample.getImageData(0,0,42,24).data;
    let r=0,g=0,b=0,l=0,weight=0;
    for(let i=0;i<px.length;i+=4){
      const hi=Math.max(px[i],px[i+1],px[i+2]),lo=Math.min(px[i],px[i+1],px[i+2]);
      const w=1+(hi-lo)*.15;
      r+=px[i]*w;g+=px[i+1]*w;b+=px[i+2]*w;
      weight+=w;l+=.24*px[i]+.66*px[i+1]+.1*px[i+2];
    }
    r/=weight;g/=weight;b/=weight;
    const peak=Math.max(1,r,g,b),chroma=peak-Math.min(r,g,b);
    const channel=(x:number)=>clamp(1-((peak-x)/peak)*2.05,.22,1);
    targetColor.setRGB(channel(r),channel(g),channel(b),T.SRGBColorSpace);
    if(chroma<7)targetColor.lerp(new T.Color('#70a7f6'),.63);
    targetLuma=clamp(l/(42*24*105),.12,1);
  }
  const sideScreens=new Map<string,T.Texture>();
  let sideUrl='',sideFailed=false;
  function showSide(url:string,texture:T.Texture){
    if(disposed || sideUrl!==url)return;
    left.map=texture;
    left.color.set(0xffffff);
    left.needsUpdate=true;
    request();
  }
  function updateSide(){
    const url=screens[options.lang][options.dark?'dark':'light'];
    if(url===sideUrl)return;
    sideUrl=url;
    const cached=sideScreens.get(url);
    if(cached){
      if(cached.image)showSide(url,cached);
      return;
    }
    const texture=new T.TextureLoader().load(url,loaded=>{
      if(disposed){loaded.dispose();return;}
      loaded.colorSpace=T.SRGBColorSpace;
      loaded.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
      showSide(url,loaded);
    },undefined,()=>{
      sideScreens.delete(url);
      if(disposed || url!==sideUrl)return;
      sideUrl='';
      sideFailed=true;
      request();
    });
    sideScreens.set(url,texture);
  }
  function syncMovie(){
    if(visible&&!disposed&&!document.hidden&&options.project==='linkten'&&!options.paused){
      if(video.paused)void video.play().catch(()=>{});
    } else video.pause();
  }
  function onFilm(){
    if(disposed)return;
    if(video.readyState<2)return;
    if(!textures.has('linkten') || textures.get('linkten')!==movie){
      textures.set('linkten',movie);
      setImage();
    }
    if(options.project==='linkten')request();
  }
  video.addEventListener('loadeddata',onFilm);
  video.addEventListener('seeked',onFilm);
  video.addEventListener('timeupdate',onFilm);
  const onVideoFrame=()=>{
    if(disposed)return;
    if(!video.paused)onFilm();
    video.requestVideoFrameCallback(onVideoFrame);
  };
  if(typeof video.requestVideoFrameCallback==='function')video.requestVideoFrameCallback(onVideoFrame);

  let drag: null|{x:number;y:number;az:number;el:number;id:number}=null;
  let moved=false;
  // Fit the top and screen corners rather than wasting space on an empty bounding box.
  const points = [[-61,-3.5,30],[-61,-3.5,-30],[61,-3.5,30],[61,-3.5,-30],[-78,43,7],[-28,43,-23],[33,45,-22],[-28,45,-25],[-78,9,7],[33,9,-20]].map(([x,y,z])=>new T.Vector3(x,y,z));
  const temp=new T.Vector3();
  // A smaller view span magnifies the desk. Offsets are relative to its fitted view.
  let span=1, targetSpan=1;
  const offset=new T.Vector2(), targetOffset=new T.Vector2();
  function zoom(factor:number, x=0, y=0){
    const next=clamp(targetSpan/factor,1/3.5,1);
    if(Math.abs(next-targetSpan)<1e-7)return false;

    // Keep the point under the mouse still, returning to the full scene on zoom out.
    const delta=targetSpan-next, limit=1-next;
    targetOffset.set(clamp(targetOffset.x+x*delta,-limit,limit),
                     clamp(targetOffset.y+y*delta,-limit,limit));
    targetSpan=next;
    request();
    return true;
  }
  function wheel(e:WheelEvent){
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !e.cancelable || !e.deltaY || Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    const rect=canvas.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const pixels=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?rect.height:1);
    const factor=Math.exp(clamp(-pixels*.00185,-.48,.48));
    const x=2*(e.clientX-rect.left)/rect.width-1;
    const y=1-2*(e.clientY-rect.top)/rect.height;
    if(zoom(factor,x,y))e.preventDefault();
  }
  function pose() {
    const angle = az;
    camera.position.set(270*Math.sin(angle)*Math.cos(el),270*Math.sin(el),270*Math.cos(angle)*Math.cos(el));
    camera.lookAt(0,0,0);camera.updateMatrixWorld();
    let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
    for(const v of points) {
      temp.copy(v).applyMatrix4(camera.matrixWorldInverse);
      left=Math.min(left,temp.x);right=Math.max(right,temp.x);
      top=Math.max(top,temp.y);bottom=Math.min(bottom,temp.y);
    }
    const aspect=width/height;
    let y=(bottom+top)*.5,x=(left+right)*.5;
    let half=Math.max((right-left)/aspect,top-bottom,124/aspect)*.531;
    x+=offset.x*half*aspect;
    y+=offset.y*half;
    half*=span;
    camera.left=x-half*aspect; camera.right=x+half*aspect;
    camera.top=y+half; camera.bottom=y-half;
    camera.updateProjectionMatrix();
  }
  function setImage() {
    lastSample=-1000;lastVideo=-1;
    const next=textures.get(options.project);
    if(next && next!==overlayMat.map){
      overlayMat.map=next;
      overlayMat.needsUpdate=true;
      opacity=0;
    }
    request();
  }
  function request(){
    if(!frameId && visible && !disposed && !document.hidden && width>0 && height>0) frameId=requestAnimationFrame(draw);
  }
  function draw(now:number) {
    frameId=0;
    if(disposed || !visible || document.hidden || !width || !height) return;
    const dt=Math.min(.06,(now-last)/1000);last=now;
    const ease=reduced ? 1 : 1-Math.exp(-12*dt);
    az+=(targetAz-az)*ease; el+=(targetEl-el)*ease;
    span+=(targetSpan-span)*ease;
    offset.lerp(targetOffset,ease);
    const zooming=Math.abs(targetSpan-span)+offset.distanceTo(targetOffset)>.0001;
    if(!zooming){span=targetSpan;offset.copy(targetOffset);}

    pose();
    const to=textures.has(options.project)?1:0;
    opacity=reduced?to:clamp(opacity+(to?1:-1)*dt*3.35,0,1);
    const f=opacity*opacity*(3-2*opacity);
    overlayMat.opacity=f;
    windowPlane.visible=f>.002;
    windowPlane.scale.setScalar(.75+.25*f);
    windowPlane.position.y=-2.25*(1-f);
    const v=options.dark;
    if((now-lastSample>120 && lastVideo!==video.currentTime) || lastSample<0){
      const src=(to?overlayMat.map:main.map)?.image;
      if(src && (src!==video||video.readyState>=2))sampleScreen(src);
      lastSample=now;lastVideo=video.currentTime;
    }
    const damp=reduced?1:1-Math.exp(-5*dt);
    lightColor.lerp(targetColor,damp);luminance+=(targetLuma-luminance)*damp;
    if(canvas.parentElement){
      const rgb=lightColor.getHexString();
      canvas.parentElement.style.setProperty('--glow','#'+rgb);
      canvas.parentElement.style.setProperty('--power',String((v?.32:.1)+luminance*(v?.48:.19)));
    }
    monitorLight.color.copy(lightColor);reflection.color.copy(lightColor);
    const energy=.55+luminance*1.19;
    deskLight.intensity=(v?2.5:1);
    monitorLight.intensity=(v?875:188)*energy;
    reflection.intensity=(v?250:54)*energy;
    board.led.color.set(v?'#172536':'#192435');
    board.side.color.set(v?'#679cd9':'#51627a');
    renderer.render(scene,camera);
    if(!painted && (screenTimeout || ((left.map || sideFailed) && to && opacity===1))){
      painted=true;
      clearTimeout(firstScreenTimer);
      requestAnimationFrame(firstFrame);
    }

    if((!video.paused&& typeof video.requestVideoFrameCallback!=='function') || Math.abs(lightColor.r-targetColor.r)+Math.abs(lightColor.g-targetColor.g)+Math.abs(lightColor.b-targetColor.b)>.006 || Math.abs(luminance-targetLuma)>.003 || zooming || opacity!==to || Math.abs(targetAz-az)+Math.abs(targetEl-el)>.0003) request();
  }
  function resize(){
    if(width===canvas.clientWidth && height===canvas.clientHeight){request();return;}
    width=canvas.clientWidth;height=canvas.clientHeight;
    if(!width||!height)return;
    renderer.setPixelRatio(Math.min(innerWidth<=760?1.5:2.65,Math.max(2,window.devicePixelRatio),2200/width));
    renderer.setSize(width,height,false);
    request();
  }
  function reset() {

    targetSpan=1;targetOffset.set(0,0);
    targetAz=defaultAz;targetEl=defaultEl;request();
  }
  function down(e:PointerEvent) {
    if (e.button!==0 || !e.isPrimary)return;

    canvas.setPointerCapture(e.pointerId); moved=false;
    drag={x:e.clientX,y:e.clientY,az:targetAz,el:targetEl,id:e.pointerId};
  }
  function move(e:PointerEvent){
    if(!drag||drag.id!==e.pointerId) return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)<4 && !moved) return;
    moved=true;
    targetAz=clamp(drag.az-dx/width*2.55,-1.38,1.38);
    targetEl=clamp(drag.el+dy/height*1.42,.075,1.27);
    request();
  }
  function up() {drag=null;}
  function onVisible(){syncMovie();if(!document.hidden)request();}
  const ob=new ResizeObserver(resize); ob.observe(canvas);
  const view=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncMovie();if(visible)request();});
  view.observe(canvas);
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  function onPreference() {reduced=pref.matches;request();}
  pref.addEventListener('change',onPreference);
  document.addEventListener('visibilitychange',onVisible);
  canvas.addEventListener('wheel',wheel,{passive:false});
  canvas.addEventListener('pointerdown',down);
  canvas.addEventListener('pointermove',move);
  canvas.addEventListener('pointerup',up);
  canvas.addEventListener('pointercancel',up);
  canvas.addEventListener('lostpointercapture',up);

  function update(next:SceneOptions) {
    options=next;
    selectFilm(next.lang);
    updateSide();
    syncMovie();
    const dark=next.dark;
    sky.intensity=dark ? .83 : 1.55;
    light.intensity=dark?1.35:2.02;
    light.color.set(dark?'#dee5ff':'#fff4df');
    rim.intensity=dark ? .71 : .78;
    edge.intensity=dark ? .32 : .54;
    if(next.project && next.project!=='linkten' && !textures.has(next.project) && previousProject!==next.project){
      const info=PROJECTS.find(pr=>pr.id===next.project);
      if(info) {
        const tex=new T.TextureLoader().load(info.preview,()=>{
          if(disposed){tex.dispose();return;}
          tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
          textures.set(next.project,tex);
          setImage();
        });
      }
    }
    previousProject=next.project;
    setImage();
    resize();
  }
  update(options);
  return {
    update,reset,zoom,
    rotate(dx:number,dy:number){targetAz=clamp(targetAz+dx,-1.38,1.38);targetEl=clamp(targetEl+dy,.075,1.27); request();},
    dispose(){
      clearTimeout(firstScreenTimer);
      disposed=true;ob.disconnect();view.disconnect();cancelAnimationFrame(frameId);video.removeEventListener('loadeddata',onFilm);video.removeEventListener('timeupdate',onFilm);
      video.removeEventListener('seeked',onFilm);video.pause();video.removeAttribute('src');video.load();
      document.removeEventListener('visibilitychange',onVisible);pref.removeEventListener('change',onPreference);
      canvas.removeEventListener('wheel',wheel);
      canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);
      canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up);
      canvas.removeEventListener('lostpointercapture',up);
      left.map=null;
      sideScreens.forEach(t=>t.dispose());sideScreens.clear();
      world.traverse(obj=>{
        if(obj instanceof T.Mesh){obj.geometry.dispose(); obj.material.map?.dispose();obj.material.dispose();}
      });
      textures.forEach(t=>t.dispose());movie.dispose();light.shadow.dispose();renderer.dispose();
    }
  };
}
