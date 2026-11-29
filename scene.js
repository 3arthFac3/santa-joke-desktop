const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const end = 14.25;
const taskbarInset = Math.max(0, Number(new URLSearchParams(location.search).get('taskbarInset')) || 0);
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a,n));
const smooth = n => { n=clamp(n); return n*n*(3-2*n); };
let w,h;
function resize() {
  w=innerWidth; h=innerHeight;
  const ratio=Math.min(devicePixelRatio,2);
  canvas.width=Math.round(w*ratio); canvas.height=Math.round(h*ratio);
  ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
}
resize();
addEventListener('resize',resize);
const snow = Array.from({length:230},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
function oval(x,y,rx,ry,color,stroke) {
  ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2); ctx.fillStyle=color; ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
}
function rr(x,y,w,h,r,color) {
  ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fillStyle=color;ctx.fill();
}
function line(points,width,color) {
  ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);
  ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
const red='#c92341', dark='#8d1334', fur='#fff6ec', boot='#292034', skin='#ffbd99';
function bottle(x,y,angle) {
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  rr(-6,-57,12,28,3,'#654016');
  oval(0,-56,7,3,'#ca8d49','#3e260f');
  rr(-15,-39,30,46,8,'#5d3717');
  rr(-12,-35,24,39,5,'#a35420');
  rr(-10,-34,4,33,2,'#f7a349');
  rr(-14,-25,28,17,3,'#f7d88d');
  ctx.fillStyle='#452616';ctx.font='900 10px sans-serif';ctx.textAlign='center';ctx.fillText('RUM',0,-13);
  ctx.restore();
}
function santa(t,walking,lift,gesture,burp) {
  const step=walking?Math.sin(t*10):0;
  for(const side of [-1,1]){
    const x=side*18+step*side*19;
    line([[side*17,-39],[x,-14]],21,side===1?red:dark);
    rr(x-13,-17,33,17,6,boot);
  }
  oval(0,-73,43,49,red,dark);
  rr(-38,-56,76,13,4,boot);rr(-10,-58,21,17,4,'#ffc361');rr(-5,-54,11,9,2,boot);
  rr(-36,-43,72,10,5,fur);
  oval(7,-129,28,29,skin);
  for(const pair of [[-12,-122],[2,-111],[17,-108],[29,-119]])oval(...pair,16,17,fur);
  oval(18,-127,19,8,fur); oval(27,-132,8,6,'#ee8e82');
  oval(16,-141,2.3,3.2,boot);oval(29,-141,2.3,3.2,boot);
  oval(25,-119,burp?7:4,burp?8:2,'#78253b');
  ctx.beginPath();ctx.moveTo(-24,-147);ctx.quadraticCurveTo(-22,-187,13,-178);ctx.quadraticCurveTo(40,-175,45,-157);ctx.lineTo(30,-148);ctx.closePath();ctx.fillStyle=red;ctx.fill();
  line([[-23,-150],[33,-151]],12,fur);oval(46,-157,9,9,fur);
  line([[-28,-96],[-43,-75],[-45+step*9,-61]],15,dark);
  oval(-45+step*9,-60,8,8,fur);
  const x=44+27*lift,y=-66-34*lift;
  if(gesture){
    line([[28,-95],[49,-83],[62,-111]],17,red);
    oval(62,-111,13,11,fur);
    line([[64,-113],[64,-139]],8,fur);
    for(const dx of [-9,-4,5,10]) oval(63+dx,-113,3.5,5,fur);
  } else {
    line([[27,-96],[42,-87],[x,y]],17,red);
    bottle(x,y+2,-1.20*lift);
    oval(x-5,y+2,8,8,fur);
  }
}
function rear(p) {
  const lean=smooth(p), spread=1+lean*.24;
  ctx.save();ctx.scale(spread,1);
  line([[-23,-58],[-31,-12]],24,dark);line([[23,-58],[31,-12]],24,red);
  rr(-49,-17,33,17,6,boot);rr(15,-17,33,17,6,boot);
  oval(0,-104+lean*20,37,31,dark);
  oval(0,-128+lean*27,27,17,red);
  line([[-22,-125+lean*27],[20,-125+lean*27]],8,fur);
  oval(-24,-127+lean*24,8,8,fur);
  oval(-24,-69-lean*4,29,32,'#d72b49',dark);
  oval(24,-69-lean*4,29,32,'#d72b49',dark);
  line([[0,-92],[0,-54]],2,'#9c1935');
  if (lean > .35) {
    ctx.save();
    ctx.globalAlpha = smooth((lean-.35)/.35);
    ctx.translate(Math.sin(performance.now()/150)*2, -47);
    oval(0,-4,10,12,'#e3a17f','#7f4641');
    oval(-7,7,9,12,'#daa083','#7f4641');
    oval(7,8,9,12,'#efb295','#7f4641');
    for (const [x,y] of [[-13,0],[-8,-6],[-4,4],[1,-7],[5,0],[10,-3],[13,4],[-12,8],[-3,12],[7,12]]) {
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-3,y-4,x-1,y-6);
      ctx.strokeStyle='#633c35';ctx.lineWidth=1;ctx.stroke();
    }
    ctx.restore();
  }
  if (lean>.85) {
    for (const side of [-1,1]) for(let i=0;i<3;i++){
      const y=-98+i*20,x=side*(57+i%2*5);
      line([[x,y],[x+side*11,y+(i-1)*5]],3,'#fff1ce');
    }
  }
  ctx.restore();
}
const sound = new Audio('burp.ogg');
sound.preload = 'auto';
sound.volume = .76;
function speech(message, x, y, scale) {
  if (!message) return;
  const fontSize=clamp(scale*18,14,26);
  ctx.font=`800 ${fontSize}px "Segoe UI", sans-serif`;
  ctx.textAlign='center'; ctx.textBaseline='middle';
  const width=Math.min(w-16,ctx.measureText(message).width+30);
  const center=clamp(x,width/2+8,w-width/2-8);
  const top=Math.max(8,y-fontSize-28);
  rr(center-width/2,top,width,fontSize+18,12,'#342138');
  ctx.fillStyle='#fff6ec';ctx.fillText(message,center,top+(fontSize+18)/2,width-18);
}
let sounded=false, started;
function frame(now) {
  started ??= now;
  const t=(now-started)/1000;
  ctx.clearRect(0,0,w,h);
  if(t>=end)return;
  const entry=4.2,exit=10.15;
  const moving=t<entry||t>=exit;
  const opacity=t<entry?1: t<exit? .24+.76*(1-smooth((t-entry)*3))*1 : .24+.76*smooth((t-exit)*4);
  for(const [sx,sy,s,v] of snow){
    const x=((sx*w+t*(13+s*22)+Math.sin(t*2+sy*42)*9)%w+w)%w;
    const y=(sy*h+t*(35+s*87))%h;
    oval(x,y,1+s*2.4,1+s*2.4,`rgba(239,249,255,${opacity*(.30+v*.58)})`);
  }
  const ground=Math.max(1,h-taskbarInset);
  const scale=clamp(ground*.48/185,.55,2.75);
  const edge=scale*87;
  const x=t<entry?-edge+(w/2+edge)*clamp(t/entry):t<exit?w/2:w/2+(w/2+edge)*clamp((t-exit)/3.95);
  const lean=t>=6.0&&t<8.55;
  const press=lean?smooth((t-6.0)/.60)*(1-smooth((t-7.82)/.73)):0;
  const lift=t<entry?smooth((t-.45)/1.2)*(1-smooth((t-3.25)/.75)):0;
  const burping=t>=4.22&&t<5.98;
  if(t>=4.22&&!sounded){sounded=true;sound.play().catch(()=>{});}
  ctx.save();ctx.translate(x,ground-(moving?Math.abs(Math.sin(t*10))*5:0));
  ctx.scale(scale*(1+press*.62),scale*(1+press*.62));
  oval(0,2,47,8,'rgba(49,29,54,.28)');
  if(lean) rear(press); else santa(t,moving,lift,t>=7.27&&t<exit,burping);
  ctx.restore();
  const message=t>=8.55&&t<11.65?'Here, have a drink!':
    t>=6.75&&t<8.55?'Pervert!':
    t>=4.68&&t<6?'Are you fucking kidding me, dude?':'';
  const headHeight=lean?150*(1+press*.62):185;
  speech(message,x,ground-headHeight*scale,scale);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
