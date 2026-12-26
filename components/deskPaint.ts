// Procedural materials, drawn locally. No source photographs or external resources.
import * as T from 'three';

export function surface(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c.getContext('2d')!;
}
export function mapFor(c: CanvasRenderingContext2D) {
  const t = new T.CanvasTexture(c.canvas);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
type C = CanvasRenderingContext2D;
function seed() {
  let v = 1943;
  return () => (v = (Math.imul(v,1664525)+1013904223) >>> 0)/4294967296;
}
function rect(c:C, x:number, y:number, w:number, h:number, r:number, color:string) {
  c.fillStyle = color;
  c.beginPath(); c.roundRect(x,y,w,h,r); c.fill();
}
// A continuous landscape across the two panels. No files, account info or clock.
export function desktop(right=false) {
  const c=surface(1440,810), rand=seed();
  const sky=c.createLinearGradient(0,0,0,790);
  sky.addColorStop(0,'#101d30'); sky.addColorStop(.34,'#475e79');
  sky.addColorStop(.6,'#acc3cf');sky.addColorStop(.88,'#dce4de');
  c.fillStyle=sky; c.fillRect(0,0,1440,810);
  c.translate(right?-1440:0,0);
  const glow=c.createRadialGradient(940,280,5,940,280,475);
  glow.addColorStop(0,'#fffce079');glow.addColorStop(1,'#ffeec500');
  c.fillStyle=glow;c.fillRect(0,0,2880,790);
  c.fillStyle='#fff9e8'; c.beginPath();c.arc(940,272,48,0,Math.PI*2); c.fill();
  const colors=['#8296a6','#647e95','#445f75','#30455e','#20344e','#152739','#0a1727','#08101a'];
  colors.forEach((shade,j)=>{
    c.beginPath(); c.moveTo(0,820);let grain=0;
    for(let i=0;i<=2880;i+=2) {
      grain=.81*grain+(rand()-.5)*4;
      const y=427+45*j+80*Math.sin(.005*i+j*1.88)+50*Math.cos(i*.009+j*.87)+
        17*Math.sin(.022*i+.8*j)+8*Math.cos(i*.055+j*.33)+grain;
      c.lineTo(i,y);
    }
    c.lineTo(2880,820);c.closePath();
    const layer=c.createLinearGradient(0,355+j*50,0,592+j*38);
    layer.addColorStop(0,shade);layer.addColorStop(1,j>5?'#040c14':colors[Math.max(0,j-1)]);
    c.fillStyle=layer;c.fill();
  });
  return mapFor(c);
}

export function padFabric() {
  const c=surface(800,900);
  c.fillStyle='#16151d'; c.fillRect(0,0,800,900);
  for(let j=0;j<900;j+=5) {
    c.fillStyle='#f4edff0b'; c.fillRect(0,j,800,1.3);
    for(let k=j%2*2;k<800;k+=6)c.fillRect(k,j,2,2.8);
  }
  c.setLineDash([4,3]); c.lineWidth=2; c.strokeStyle='#57515e';
  c.beginPath(); c.roundRect(9,9,782,882,28); c.stroke();
  c.font='italic 800 23px Arial'; c.textAlign='right'; c.fillStyle='#dfdfec'; c.fillText('WRAITH',748,842);
  c.fillRect(654,847,94,2.4);
  return mapFor(c);
}

export function speakerGrill() {
  const c=surface(1200,125);
  const g=c.createLinearGradient(0,0,0,125);
  g.addColorStop(0,'#141219');g.addColorStop(.34,'#454550');g.addColorStop(1,'#191a22');
  c.fillStyle=g;c.fillRect(0,0,1200,125);
  c.fillStyle='#0b0c12';
  for(let i=0;i<20;i++)for(let j=0;j<189;j++) {
    c.beginPath();c.arc(6.4*j+3.2*(i%2),i*6.3,2.3,0,Math.PI*2);c.fill();
  }
  return mapFor(c);
}

export function contact(w:number,h:number,r:number,blur:number) {
  const width=w+blur*4, height=h+blur*4;
  const c=surface(Math.ceil(width*13),Math.ceil(height*13));
  c.filter='blur('+blur*10+'px)';
  c.scale(13,13);
  rect(c,2*blur,2*blur,w,h,r,'#090718');
  return {map:mapFor(c),width,height};
}
