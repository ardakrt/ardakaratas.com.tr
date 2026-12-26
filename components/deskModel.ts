import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { surface,mapFor,padFabric,desktop,contact,speakerGrill } from './deskPaint';
type Parent = T.Object3D;
type Mat = T.Material;
type Point = [number,number,number];
const PI = Math.PI;
const V = (...p:Point) => new T.Vector3(...p);
function paint(color:string,shine=36, specular=0x14151a) {
  return new T.MeshPhongMaterial({color,shininess:shine,specular});
}
function put(parent:Parent,geo:T.BufferGeometry,mat:Mat,x=0,y=0,z=0,shadow=true) {
  const m=new T.Mesh(geo,mat);
  m.position.set(x,y,z);
  m.castShadow=shadow; m.receiveShadow=shadow;
  parent.add(m); return m;
}
function group(parent:Parent,x:number,y:number,z:number,angle=0) {
  const g=new T.Group();g.position.set(x,y,z);g.rotation.y=angle;parent.add(g);return g;
}
function box(g:Parent,mat:Mat,w:number,h:number,d:number,r:number,x:number,y:number,z:number) {
  return put(g,new RoundedBoxGeometry(w,h,d,2,r),mat,x,y,z);
}
function disk(g:Parent,mat:Mat,r:number,h:number,x:number,y:number,z:number) {
  return put(g,new T.CylinderGeometry(r,r,h,40),mat,x,y,z);
}
function line(g:Parent,mat:Mat,points:Point[],r:number) {
  const path=new T.CatmullRomCurve3(points.map(t=>V(...t)));
  return put(g,new T.TubeGeometry(path,points.length*9,r,8,false),mat);
}
function rail(g:Parent,mat:Mat,from:Point,to:Point,width:number,depth:number){
  const a=V(...from),b=V(...to),v=b.clone().sub(a);
  const m=box(g,mat,width,depth,v.length(),.38,...a.lerp(b,.5).toArray());
  m.quaternion.setFromUnitVectors(V(0,0,1),v.normalize());return m;
}
function plane(g:Parent,mat:Mat,w:number,h:number,x:number,y:number,z:number,flat=false) {
  const m=put(g,new T.PlaneGeometry(w,h),mat,x,y,z,false);
  if(flat) m.rotation.x=-PI/2;
  return m;
}
function ao(g:Parent,x:number,y:number,z:number,w:number,d:number,blur:number,opacity:number,r=.5) {
  const {map,width,height}=contact(w,d,r,blur);
  const m=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity});
  const shadow=plane(g,m,width,height,x,y,z,true);
  shadow.renderOrder=1;
  return shadow;
}
function label(g:Parent,text:string,w:number,h:number,x:number,y:number,z:number,color:string) {
  const c=surface(512,80);
  c.fillStyle=color; c.font='bold 66px Arial'; c.textAlign='center';c.fillText(text,256,66);
  return plane(g,new T.MeshBasicMaterial({transparent:true,map:mapFor(c)}),w,h,x,y,z);
}
function keyboard(world:Parent, black:Mat, white:Mat, trim:Mat) {
  const g=group(world,-9,0,14.5);
  g.name='Wraith W75';
  g.scale.set(1.25,1.10,1.25);
  ao(g,0,.046,0,34,14,1.25,.68,1);
  ao(g,0,.056,0,33,13,.45,.81,1);
  box(g,black,34.4,1.4,14.1,.42,0,.78,0);
  box(g,black,34,.47,13.7,.22,0,1.49,0);
  const led=new T.MeshBasicMaterial({color:'#409cff'});
  box(g,led,30.58,.21,12.92,.1,-1.32,1.73,0);
  box(g,led,1.88,.20,5.8,.09,15.55,1.73,-.89);
  box(g,led,5.83,.20,1.85,.08,13,1.73,5.36);
  // Positions follow the 650 × 270 faceplate in the W75 top view.
  const pitch=38.23;
  const rows=[
    '" 1 2 3 4 5 6 7 8 9 0 * - Backspace:2',
    'Tab:1.5 Q W E R T Y U I O P Ğ Ü ,:1.5',
    'Caps:1.75 A S D F G H J K L Ş İ Enter:2.25',
    'Shift:2.25 Z X C V B N M Ö Ç . Shift:1.75',
    'Ctrl:1.25 Win:1.25 Alt:1.25 _:6.25 Alt Fn Ctrl'
  ];
  const c=surface(2048,840);
  c.scale(2048/34.4,840/14.1); c.translate(17.2,7.05);
  c.textAlign='left'; c.textBaseline='middle';
  const caps:T.BufferGeometry[]=[];
  const bulbs:T.BufferGeometry[]=[];
  const addKey=(x:number,z:number,width:number,name:string) => {
    const cap=new RoundedBoxGeometry(width,1.07,1.82,2,.16);
    const pos=cap.getAttribute('position');
    for(let i=0;i<pos.count;i++) {
      const h=pos.getY(i)+.54;
      pos.setX(i,pos.getX(i)*(1-.2*h/width));pos.setZ(i,pos.getZ(i)*(1-.14*h));
    }
    cap.computeVertexNormals();cap.translate(x,2.57,z);caps.push(cap);
    bulbs.push(new T.BoxGeometry(width-.13,.36,1.64).toNonIndexed().translate(x,1.98,z));
    c.fillStyle='#383e4b';
    c.font='500 '+(name.length>1?.354:.478)+'px Arial';
    if(name!=='_')c.fillText(name,x-width*.5+.29,z-.29);
    const second='1234567890*-'.indexOf(name);
    if(second>=0){
      c.font='500 .321px Arial';
      c.fillText(['!',"'","^","+","%","&","/","(",")","=","?","_"][second],x+.19,z+.17);
    }
  };
  const gx=(pixel:number)=>(pixel-399)*34.4/650;
  const gz=(pixel:number)=>(pixel-400)*14.1/270;
  const key=(center:number,row:number,name:string,width=1)=>addKey(gx(center),gz(row),pitch*width*34.4/650-.173,name);
  key(104,298,'Esc');
  for(let i=0;i<12;i++) key(163+Math.floor(i/4)*162+i%4*38.3,298,'F'+(i+1));
  key(638,298,'Del');
  rows.forEach((row,i)=>{
    let x=85.4;
    for(const token of row.split(' ')) {
      const [name,u]=token.split(':');
      const size=Number(u??1);
      key(x+pitch*size/2,[344,383,421,459,498][i],name,size);
      x+=pitch*size;
    }
  });
  ['Home','PgUp','PgDn'].forEach((name,i)=>key(693,343+i*38.2,name));
  key(645,463,'↑');key(607,502,'←');key(645,502,'↓');key(683,502,'→');
  box(g,black,2.51,.51,2.01,.08,gx(694),1.99,gz(459));
  const brand=surface(320,120);
  brand.font='700 63px Arial';brand.fillStyle='#dedfe5';brand.fillText('WRAITH',10,74);
  brand.fillRect(10,90,286,6);
  plane(g,new T.MeshBasicMaterial({map:mapFor(brand),transparent:true}),1.79,.73,gx(694),2.252,gz(459),true);
  const capsGeo=mergeGeometries(caps);
  const p=capsGeo.getAttribute('position');
  const col=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++) {
    const u=T.MathUtils.smoothstep(p.getY(i),2.07,3.04);
    col[i*3]=.16+.84*u;col[i*3+1]=.27+.73*u;col[i*3+2]=.48+.52*u;
  }
  capsGeo.setAttribute('color',new T.BufferAttribute(col,3));
  const material=paint('#fafaff'); material.vertexColors=true;
  put(g,capsGeo,material);
  const side=new T.MeshBasicMaterial({color:'#9fdcff'});
  put(g,mergeGeometries(bulbs),side);
  caps.concat(bulbs).forEach(x=>x.dispose());
  plane(g,new T.MeshBasicMaterial({map:mapFor(c),transparent:true,depthWrite:false}),34.4,14.1,0,3.12,0,true);
  disk(g,black,1.055,1.24,15.55,2.43,-5.42);
  disk(g,trim,1.012,.06,15.55,3.064,-5.42);
  disk(g,black,.964,.05,15.55,3.1,-5.42);
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20;
    box(g,trim,.036,.88,.038,.01,15.55+1.054*Math.sin(a),2.55,-5.42+1.054*Math.cos(a));
  }
  return {led,side};
}

function mouse(world:Parent,black:Mat,white:Mat,metal:Mat) {
  const g=group(world,36.6,.44,10);
  g.name='ATK A9 Ultra';
  ao(g,-.45,.025,-.25,6.3,11.55,.89,.84,3);
  // Profile sections derived from the white shell and gently narrowed waist.
  const contour=[
    [-6.26, 0,.66],[-6.08,1.02,1.45],[-5.56,2.13,1.84],
    [-4.63,2.90,2.22],[-3.48,3.13,2.65],[-1.6,3.12,3.21],
    [-.5,3.03,3.56],[.75,3.08,3.88],[2.2,3.15,3.94],[3.6,3.05,3.6],
    [4.85,2.51,2.78],[5.92,1.43,1.68],[6.28,0,.66]
  ];
  const curve=new T.CatmullRomCurve3(contour.map(([z,x,y])=>V(x,y,z)));
  const point=(u:number,a:number):Point=>{
    const t=curve.getPoint(u),co=Math.cos(a),si=Math.sin(a);
    const x=t.x*Math.sign(si)*Math.pow(Math.abs(si),.79);
    const y=co>0 ? .66+(t.y-.66)*Math.pow(co,.69) : .66+.54*co;
    return [x,.66+(y-.66)*Math.min(1,24*u,24*(1-u)),t.z];
  };
  const mesh=new T.BufferGeometry(),v:number[]=[],idx:number[]=[];
  for(let r=0;r<=96;r++)for(let k=0;k<=64;k++){
    v.push(...point(r/96,k*Math.PI/32));
    const j=r*65+k;
    if(k<64 && r<96)idx.push(j,j+65,j+1,j+1,j+65,j+66);
  }
  mesh.setAttribute('position',new T.Float32BufferAttribute(v,3));
  mesh.setIndex(idx);mesh.computeVertexNormals();
  put(g,mesh,white);
  const fit=(u:number,a:number):Point=>{const [x,y,z]=point(u,a);return [x,y+.015,z];};
  line(g,black,Array.from({length:26},(_,i)=>fit(.03+i*.016,0)),.028);
  line(g,black,Array.from({length:33},(_,i)=>fit(.43,1.053*(i-16)/16)),.029);
  for(const d of [-1,1]){
    line(g,black,Array.from({length:23},(_,i)=>fit(.243+i*.0085,d*(1.05+.12*Math.pow((22-i)/22,4)))),.028);
  }
  const wheel=group(g,0,2.55,-4.07);
  wheel.rotation.x=-.38;
  box(wheel,black,1.03,.28,1.98,.137,0,-.18,0);
  disk(wheel,black,.927,.77,0,-.57,0).rotation.z=PI/2;
  const tread=paint('#34343b',51);
  for(let i=-7;i<=7;i++){
    const a=i*.089;
    box(wheel,tread,.755,.054,.041,.017,0,-.57+.931*Math.cos(a),.931*Math.sin(a)).rotation.x=a;
  }
  box(wheel,metal,.35,.06,.105,.027,0,-.025,-1.53);
  for(let i=0;i<2;i++) box(g,black,.22,.41,1.63,.102,-3.11-i*.022,1.52,-1.31+i*1.91);
  const mark=surface(240,260);
  mark.fillStyle='#94969e5c';
  mark.fill(new Path2D('M20 150 L147 0 L101 170 L73 145 Z M129 102 L183 107 L226 89 L106 253 Z'));
  const badge=new T.PlaneGeometry(1,1,20,20);
  const coords=badge.getAttribute('position');
  for(let i=0;i<coords.count;i++){
    const u=.705-.105*coords.getY(i),x=coords.getX(i)*1.57;
    const angle=Math.asin(Math.sign(x)*Math.pow(Math.abs(x)/curve.getPoint(u).x,1/.79));
    const [,y,z]=point(u,angle);
    coords.setXYZ(i,x,y+.022,z);
  }
  put(g,badge,new T.MeshBasicMaterial({map:mapFor(mark),transparent:true,depthWrite:false}));
  return g;
}

export function model() {
  const world=new T.Group();
  const black=paint('#171821',52), trim=paint('#303340',36), white=paint('#fafafa',44);
  const casing=paint('#11131b',60), metal=paint('#a2a6b4',72,0x5a5864);
  const lip=paint('#f6f4f0',62);
  // Dimensions are in centimetres. The left display overhangs the tabletop.
  box(world,trim,117.5,1.15,55,.3,0,-2.88,0);
  const table=paint('#edeae8',49,0x07070b);
  const tint=surface(1220,600);
  const grad=tint.createLinearGradient(0,115,1120,580);
  grad.addColorStop(0,'#cecdd6');grad.addColorStop(.42,'#efedf4');grad.addColorStop(.92,'#ffffff');
  tint.fillStyle=grad;tint.fillRect(0,0,1220,600);
  const bevel=new RoundedBoxGeometry(122,2.58,60,3,.40);
  const face=bevel.getAttribute('position'),uvs=bevel.getAttribute('uv');
  for(let i=0;i<face.count;i++) uvs.setXY(i,face.getX(i)/122+.5,.5-face.getZ(i)/60);
  table.map=mapFor(tint);
  put(world,bevel,table,0,-1.29,0);
  ao(world,-27,.015,-12,27,6,6,.18,2);
  ao(world,-38,.021,-5,18,8,5,.12,3);
  ao(world,1,.012,-17,52,8,4,.23,3);
  ao(world,-10,.015,14,43,17.6,3,.24,2);
  const mount=group(world,-23,0,-27);
  disk(mount,black,5.85,1.54,0,.8,0);
  disk(mount,trim,4.5,.52,0,1.66,0);
  disk(mount,black,1.94,27,0,14.55,0);
  ao(world,-23,.039,-26,12,7,1.58,.7,3);
  rail(world,black,[-23,18,-27],[-36,21,-29],3.5,4);
  rail(world,black,[-36,21,-29],[-56,25,-12],3.2,4.3);
  rail(world,black,[-23,24,-27],[-13,25,-31],3,4);
  rail(world,black,[-13,25,-31],[2,27,-24.6],3,4);
  const overlayMat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:0});
  let windowPlane:T.Mesh;
  function monitor(x:number,y:number,z:number,w:number,rotation:number,secondary:boolean){
    const frame=group(world,x,y,z,rotation);
    frame.rotation.order='YXZ';
    frame.rotation.x=-.074;
    const h=w*9/16, band=secondary?1.6:1.35;
    box(frame,casing,w*.76,h*.8,2.4,1.13,0,0,-1.65);
    box(frame,trim,12,12,1.8,.8,0,0,-3.3);
    box(frame,casing,w+1.35,h+.67+band,1.57,.32,0,(.67-band)*.5,-.58);
    box(frame,secondary?lip:black,w+1.32,band,.54,.14,0,-(h+band)/2,.06);
    label(frame,secondary?'GAMEBOOSTER':'✦',secondary?5.8:2.8,.64,0,-(h+band)/2,.34,secondary?'#484957':'#e3e5f0');
    box(frame,new T.MeshBasicMaterial({color:'#9ed6ff'}),.32,.084,.06,.025,w/2-1.29,-h/2-band*.6,.35);
    const panel=new T.MeshBasicMaterial({color:0xffffff});
    plane(frame,panel,w,h,0,0,.24);
    if(!secondary) {
      windowPlane=plane(frame,overlayMat,w,h,0,0,.265);
      windowPlane.renderOrder=3;
      windowPlane.visible=false;
    }
    return panel;
  }
  const left=monitor(-52.75,25.8,-7,53.5,.545,true);
  const main=monitor(2.9,27,-21.65,58.6,-.049,false);
  left.color.set(0x101115);
  main.map=desktop(true);
  const sound=group(world,6.75,0,-21.25);
  ao(world,6.75,.05,-21.25,33.1,6.1,1.13,.82,1.3);
  box(sound,lip,34.4,5.35,6.7,.89,0,2.85,0);
  box(sound,black,34.61,3.55,6.79,.72,0,2.89,0);
  plane(sound,new T.MeshPhongMaterial({map:speakerGrill()}),33.05,3.05,0,2.93,3.4);
  disk(sound,metal,2.04,.38,0,5.52,0);
  disk(sound,lip,1.6,.52,0,5.8,0);
  disk(sound,metal,1.24,.08,0,6.06,0);
  box(sound,new T.MeshBasicMaterial({color:'#c2ecfe'}),.43,.13,.08,.036,.15,2.74,3.46);
  // Right-hand cloth mat. The printed border is part of the texture.
  const padShape=new T.Shape();
  const x=20,y=22.5,r=1.64;
  padShape.moveTo(-x+r,y);padShape.lineTo(x-r,y);padShape.absarc(x-r,y-r,r,PI/2,0,true);
  padShape.lineTo(x,-y+r);padShape.absarc(x-r,-y+r,r,0,-PI/2,true);
  padShape.lineTo(-x+r,-y);padShape.absarc(-x+r,-y+r,r,-PI/2,-PI,true);
  padShape.lineTo(-x,y-r);padShape.absarc(-x+r,y-r,r,PI,PI/2,true);
  const cloth=new T.ExtrudeGeometry(padShape,{depth:.29,bevelSize:.064,bevelThickness:.06,bevelSegments:2});
  const uv=cloth.getAttribute('uv');
  for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/40+.5,uv.getY(i)/45+.5);
  put(world,cloth,new T.MeshPhongMaterial({map:padFabric(),specular:0x050507}),36.6,.08,5.21).rotation.x=-PI/2;
  ao(world,36.6,.032,5.21,40.34,45.34,.29,.68,1.6);
  mouse(world,black,white,metal);
  const board=keyboard(world,black,white,trim);
  return {world,board,left,main,overlayMat,windowPlane:windowPlane!};
}
