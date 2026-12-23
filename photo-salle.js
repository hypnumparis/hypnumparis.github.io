/* Salle de photographie : couloir 3D (ordinateur seulement). Chargé à la demande par salon.js ; dépend de vendor/three-r128.min.js. */
(function(){
if(window.__photoSalle) return;
var AR={"louvre5":1.3333,"louvre9":1.3333,"louvre6":1.3333,"louvre7":1.2832,"louvre8":1.3333,"louvre2":1.3333,"louvre1":1.3333,"louvre3":1.3333,"louvre4":0.75,"msm4":1.7766,"msm3":1.7766,"msm1":1.7766,"vatican2":0.5625,"vatican4":1.6736,"vatican1":1.7778,"vatican6":1.7778,"vatican7":1.6771,"vatican3":1.7778,"vatican5":0.5625,"dieppe1":0.75,"dieppe2":0.6607,"dieppe3":1.5419,"maman1":0.5621,"maman2":0.5621,"maman3":1.7766,"fontainebleau2":1.3333,"fontainebleau1":1.3333,"ignazio1":0.5625,"borghese4":1.7766,"borghese3":0.5621,"borghese7":1.7766,"borghese5":0.5621,"borghese8":1.7766,"borghese1":1.7241,"borghese2":1.7766,"borghese6":0.6143,"stpierre1":1.7778,"stpierre2":1.7778,"stpierre3":1.7778,"caravage2":0.5943,"caravage1":0.5571,"campagne2":1.7766,"campagne3":1.7766,"campagne1":1.7766,"fontainebleau4":1.3333,"fontainebleau3":1.3333,"fontainebleau7":1.5351,"fontainebleau5":1.3333,"fontainebleau6":0.75,"colisee1":0.56,"rome1":1.7766,"rome2":1.7766};
var api=window.__photoSalle={on:false,ready:false,gen:0,css:0};
function tt(t){try{return window.__t?window.__t(t):t;}catch(e){return t;}}
api.open=function(cb){
  var l=(document.documentElement.getAttribute('data-lang')||document.documentElement.lang||'fr').slice(0,2);
  var VT=document.documentElement.getAttribute('data-theme')?'velours':'creme';
  if(api.ready&&api.theme===VT){api.box.classList.remove('off');api.on=true;api.size&&api.size();return true;}
  if(api.ready){api.gen++;api.on=false;api.ready=false;api.kill&&api.kill();api.box.remove();}
  var gen=api.gen;api.theme=VT;
  try{var c0=document.createElement('canvas');if(!(c0.getContext('webgl')||c0.getContext('experimental-webgl'))||!window.THREE)return false;}catch(e){return false;}
  var TX=l==='zh'?{vf:'正对墙面',vc:'走廊视角',ov:'回到入口',ex:'退出',li:'列表',ld:'摄影厅加载中…',h:'滑动前进 · 点墙面正对观看 · 点照片放大 · 双指缩放',pd:'油画与素描'}:l==='en'?{vf:'Face the wall',vc:'Corridor view',ov:'Back to start',ex:'Exit',li:'List',ld:'Opening the photo hall…',h:'Scroll to walk · click a wall to face it · click a photo to enlarge · pinch to zoom',pd:'Paintings & drawings'}:{vf:'Vue de face',vc:'Vue couloir',ov:'Retour à l’entrée',ex:'Quitter',li:'Liste',ld:'Ouverture de la salle…',h:'Faites défiler pour avancer · cliquez un mur pour le voir de face · cliquez une photo pour l’agrandir · pincez pour zoomer',pd:'Peintures & dessins'};
  if(!api.css){api.css=1;var st=document.createElement('style');st.textContent=".psalle{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:66;overflow:hidden;background:#efe6d8;color:#1d1b18;--ink:#1d1b18;--mut:#6b675f;transition:opacity .8s ease}.psalle.off{opacity:0;visibility:hidden;pointer-events:none;transition:opacity .8s ease,visibility 0s linear .8s}\n.psalle canvas{display:block;width:100vw;height:100vh;height:100dvh;cursor:grab;touch-action:none}.psalle canvas.g{cursor:grabbing}.psalle canvas.p{cursor:pointer}\n.psalle .ps-bar{position:absolute;left:28px;top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 26px;max-width:calc(100% - 190px)}.psalle .ps-r{position:absolute;right:28px;bottom:20px;display:flex;gap:26px;align-items:center}.psalle .ps-e{position:absolute;right:28px;top:18px}\n.psalle button{font:inherit;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#1d1b18;background:none;border:0;border-bottom:1px solid transparent;border-radius:0;padding:4px 0;cursor:pointer;line-height:1.2;opacity:.75}.psalle button:hover{opacity:1}.psalle button.on{opacity:1;border-bottom-color:#1d1b18;cursor:default}.psalle .ps-bar i{width:1px;height:18px;background:rgba(29,27,24,.35);margin:0 4px}\n.psalle .ps-h{position:absolute;left:50%;bottom:58px;transform:translateX(-50%);margin:0;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#4a463f;white-space:nowrap;pointer-events:none;transition:opacity 1.2s}\n.psalle .ps-c{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);background:rgba(250,246,238,.94);padding:10px 16px;display:none;align-items:center;gap:16px;font-size:14px;max-width:calc(100vw - 32px);box-sizing:border-box}.psalle .ps-c.on{display:flex}.psalle .ps-c b{font-weight:400;font-size:17px;display:block}.psalle .ps-c span{color:#6b675f;font-size:12.5px}.psalle .ps-c button{font-size:18px;letter-spacing:0;padding:2px 6px}\n.psalle .ps-l{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#efe6d8;font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:#6b675f;transition:opacity .6s}.psalle .ps-x{display:none}.psalle .ps-t{display:flex;gap:14px;margin-right:14px;padding-right:26px;border-right:1px solid rgba(120,110,100,.4)}\n.psalle.vl{background:#3a0b0d;color:#f0e2cb}.psalle.vl button{color:#f0e2cb}.psalle.vl button.on{border-bottom-color:#f0e2cb}.psalle.vl .ps-bar i{background:rgba(240,226,203,.35)}.psalle.vl .ps-h{color:#d9c8ad}.psalle.vl .ps-c{background:rgba(58,11,13,.92)}.psalle.vl .ps-c span{color:#c9b596}.psalle.vl .ps-l{background:#3a0b0d;color:#c9b596}";document.head.appendChild(st);}
  var box=document.createElement('div');box.className='psalle'+(VT==='velours'?' vl':'');api.box=box;
  box.innerHTML='<canvas data-i="cv"></canvas><div data-i="vg" style="position:absolute;inset:0;pointer-events:none"></div><div class="ps-bar" data-i="bar"></div><div class="ps-r"><span class="ps-t" data-i="tm"></span><button type="button" data-i="vw"></button><button type="button" data-i="ov"></button></div><button type="button" class="ps-e" data-i="ex"></button><p class="ps-h" data-i="hint"></p><div class="ps-c" data-i="cap"><button type="button" data-i="pv" aria-label="←">←</button><div><b data-i="c1"></b><span data-i="c2"></span></div><button type="button" data-i="nx" aria-label="→">→</button></div><div class="ps-x"><button data-i="th"></button><button data-i="fr"></button><button data-i="sl"></button></div><div class="ps-l" data-i="ld"></div>';
  document.body.appendChild(box);
  function $(i){return box.querySelector('[data-i="'+i+'"]');}
  $('ld').textContent=TX.ld;$('hint').textContent=TX.h;$('ex').textContent=TX.ex+' ✕';
  function close(){api.on=false;box.classList.add('off');}
  var bar=$('bar');function bt(t,on,fn){var b=document.createElement('button');b.type='button';b.textContent=t;if(on)b.className='on';else b.addEventListener('click',fn);bar.appendChild(b);return b;}
  bt(TX.pd,0,function(){close();cb&&cb.salon&&cb.salon();});
  (window.HYP_CATS||[]).forEach(function(c){if(c.id==='peinture'||c.id==='dessin')return;if(c.id==='photo'){bt(tt(c.label),1);return;}bt(tt(c.label),0,function(){close();cb&&cb.list&&cb.list(c.id);});});
  bar.appendChild(document.createElement('i'));bt(TX.li,0,function(){close();cb&&cb.list&&cb.list('photo');});
  [['epure','creme'],['v2','velours']].forEach(function(q){var sb=document.querySelector('[data-theme-btn="'+q[0]+'"]'),b=document.createElement('button');b.type='button';b.textContent=sb?sb.textContent:q[0];if(q[1]===VT)b.className='on';else b.addEventListener('click',function(){if(window.__setTheme)window.__setTheme(q[0]);api.open(cb);});$('tm').appendChild(b);});
  $('ex').addEventListener('click',function(){close();cb&&cb.list&&cb.list('photo');});
  var D=(window.HYP_ITEMS||[]).filter(function(o){return o.cat==='photo'&&o.imgs&&o.imgs[0];}).map(function(o){var x={k:o.key,s:tt(o.serie||''),p:tt(o.pays||''),y:o.year||'',m:o.meta||'',t:'',a:AR[o.key]||1.3333,f:/^(https?:)?\/\//.test(o.imgs[0])?o.imgs[0]:'/'+o.imgs[0].replace(/^(\.\.\/|\.\/|\/)+/,'')};if(o.desc||o.quote)x.tx={d:o.desc?tt(o.desc):'',q:o.quote?tt(o.quote):'',c:o.quoteCap?tt(o.quoteCap):''};return x;});
  if(!D.length){box.remove();return false;}
  api.ready=true;api.on=true;var ZH=l==='zh',FF=ZH?'"Songti SC",STSong,"Noto Serif SC",serif':'"IM Fell English",Georgia,serif';
var HS=[VT],TH=HS[0]==='sombre'?'sombre':HS[0]==='clair'?'clair':HS[0]==='velours'?'velours':'creme',VL=TH==='velours',CR=TH==='creme',CM=false,FRM=TH!=='sombre',FK=HS[1]||(CR?'chene':VL?'or':'noir'),COR=HS[2]!=='s',DK=TH==='sombre',RD=TH==='rouge';if(DK||VL){var rs=box.style;rs.setProperty('--bg',VL?'#3a0b0d':'#0e0d0c');rs.setProperty('--ink',VL?'#f0e2cb':'#efe9dd');rs.setProperty('--mut',VL?'#c9b596':'#a39c90');rs.setProperty('--panel',VL?'rgba(58,11,13,.92)':'rgba(24,22,20,.9)');}
if(DK)$('vg').style.background='radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 45%,rgba(0,0,0,.5) 100%)';
var T=THREE, cv=$('cv');
var R=new T.WebGLRenderer({canvas:cv,antialias:true}); R.setPixelRatio(Math.min(devicePixelRatio,2)); R.outputEncoding=T.sRGBEncoding;
var S=new T.Scene(); S.background=new T.Color(RD?0x000000:DK?0x0e0d0c:0xe9e7e2);if(VL)S.background=new T.Color('#3a0b0d').convertSRGBToLinear();if(RD)S.fog=new T.FogExp2(0x000000,.045);
var cam=new T.PerspectiveCamera(58,1,.05,80);
var LX=13,LZ=5.6,HT=4.1,PW=6.2,PT=.16;var KC=1.12,TXW=1.0;if(COR){var tot=0,sn={};D.forEach(function(o){tot+=sz(o,KC)[0]+.42*KC;if(!sn[o.s]){sn[o.s]=1;tot+=.75*KC;}if(o.tx&&!sn[o.s+'|t']){sn[o.s+'|t']=1;tot+=TXW*KC+.42*KC;}});LX=tot/4+2.2;LZ=2.1;HT=3.5;PW=0;} // half sizes, height, partition half length, half thickness
function cvs(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t;}
// wall texture: soft wash brighter at eye level, darker toward floor, ceiling and corners
function fold(xm,ph){var t=xm*5.2*Math.PI*2,f=.5+.5*Math.sin(t+1.3*Math.sin(t*.37+ph[0])+ph[1]);return Math.pow(f,1.5)*(.72+.28*(.5+.5*Math.sin(t*.21+ph[2])));}
function wallTex(len,pools,ph){return cvs(RD?4096:2048,512,function(g,w,h){
  var v=g.createLinearGradient(0,0,0,h);
  if(CM){v.addColorStop(0,'#3d0709');v.addColorStop(.18,'#6e0d11');v.addColorStop(.5,'#84121a');v.addColorStop(.85,'#6a0c10');v.addColorStop(1,'#3a0608');}else if(DK){v.addColorStop(0,'#0f0e0e');v.addColorStop(.5,'#1f1e1d');v.addColorStop(1,'#111010');}
  else if(VL){v.addColorStop(0,'#3f0a0f');v.addColorStop(.15,'#58111a');v.addColorStop(.5,'#6b151d');v.addColorStop(.85,'#560f18');v.addColorStop(1,'#380a0e');}else if(CR){v.addColorStop(0,'#eadfce');v.addColorStop(.15,'#f1e8da');v.addColorStop(.5,'#f6efe3');v.addColorStop(.85,'#efe5d6');v.addColorStop(1,'#e2d6c3');}else{v.addColorStop(0,'#d9d6cf');v.addColorStop(.12,'#ece9e3');v.addColorStop(.5,'#f6f4ef');v.addColorStop(.86,'#eae7e0');v.addColorStop(1,'#cfccc4');}
  g.fillStyle=v;g.fillRect(0,0,w,h);
  if(RD){for(var x=0;x<w;x++){var xm=x/w*len,f=fold(xm,ph),sl=fold(xm+.004,ph)-fold(xm-.004,ph);
      var b=Math.max(.05,.12+.78*f+sl*1.6);g.fillStyle='rgb('+Math.round(140*b+4)+','+Math.round(9*b)+','+Math.round(15*b)+')';g.fillRect(x,0,1,h);}
    var vg=g.createLinearGradient(0,0,0,h);vg.addColorStop(0,'rgba(0,0,0,.85)');vg.addColorStop(.32,'rgba(0,0,0,.2)');vg.addColorStop(.62,'rgba(0,0,0,0)');vg.addColorStop(.9,'rgba(0,0,0,.35)');vg.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=vg;g.fillRect(0,0,w,h);}
  var e=.9/len,ec=DK||VL?'0,0,0':CR?'150,125,95':'90,86,78'; [[0,e,1],[1-e,1,0]].forEach(function(a){var q=g.createLinearGradient(a[0]*w,0,a[1]*w,0);q.addColorStop(a[2]?0:1,'rgba('+ec+',.26)');q.addColorStop(a[2]?1:0,'rgba('+ec+',0)');g.fillStyle=q;g.fillRect(a[0]*w,0,(a[1]-a[0])*w,h);});
  if(DK){g.globalCompositeOperation='lighter';(pools||[]).forEach(function(p){var x=p.u/len*w,y=h*(1-1.62/HT),rx=(p.w*.5+.9)/len*w,ry=(p.h*.5+1.1)/HT*h;
      g.save();g.translate(x,y);g.scale(rx,ry);var r=g.createRadialGradient(0,-.15,0,0,0,1);var pc=RD?'120,14,14':CM?'190,40,40':'250,240,226';r.addColorStop(0,'rgba('+pc+',.2)');r.addColorStop(.5,'rgba('+pc+',.1)');r.addColorStop(1,'rgba('+pc+',0)');g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore();});g.globalCompositeOperation='source-over';}
  else{var n=Math.round(len/2.2);for(var i=0;i<n;i++){var x=(i+.5)/n*w,r=g.createRadialGradient(x,h*.52,10,x,h*.52,w/n*.75);r.addColorStop(0,VL?'rgba(190,50,55,.10)':'rgba(255,253,246,.3)');r.addColorStop(1,VL?'rgba(190,50,55,0)':'rgba(255,253,246,0)');g.save();g.translate(x,h*.52);g.scale(1,1.5);g.translate(-x,-h*.52);g.fillStyle=r;g.fillRect(x-w/n,0,2*w/n,h);g.restore();}}
  var im=g.getImageData(0,0,w,h),p=im.data;for(var k=0;k<p.length;k+=4){var z=(Math.random()-.5)*(DK?3:5);p[k]+=z;p[k+1]+=z;p[k+2]+=z;}g.putImageData(im,0,0);
});}
var RDF=RD||CM,floorT=RDF?cvs(512,512,function(g,w,h){g.fillStyle='#cdc4b0';g.fillRect(0,0,w,h);g.fillStyle='#0d0c0c';var P=128,A=64,B=64;
  for(var j=-2;j<h/B+2;j+=2){var y0=j*B;g.beginPath();for(var x=0;x<=w;x+=P/2){g.lineTo(x,y0+((x/(P/2))%2?A:0));}for(var x2=w;x2>=0;x2-=P/2){g.lineTo(x2,y0+B+((x2/(P/2))%2?A:0));}g.closePath();g.fill();}
  var im=g.getImageData(0,0,w,h),p=im.data;for(var k=0;k<p.length;k+=4){var z=(Math.random()-.5)*10;p[k]+=z;p[k+1]+=z;p[k+2]+=z;}g.putImageData(im,0,0);
}):cvs(1024,1024,function(g,w,h){g.fillStyle=DK?'#3b3937':VL?'#2a0709':CR?'#dccfbb':'#8f8c86';g.fillRect(0,0,w,h);
  for(var i=0;i<900;i++){var x=Math.random()*w,y=Math.random()*h,r=20+Math.random()*120,q=g.createRadialGradient(x,y,0,x,y,r),c=Math.random()<.5?'255,255,255':'40,38,34';q.addColorStop(0,'rgba('+c+',.022)');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);}
  var im=g.getImageData(0,0,w,h),p=im.data;for(var k=0;k<p.length;k+=4){var z=(Math.random()-.5)*14;p[k]+=z;p[k+1]+=z;p[k+2]+=z;}g.putImageData(im,0,0);});
floorT.wrapS=floorT.wrapT=T.RepeatWrapping;floorT.repeat.set(RDF?14:5,RDF?6:2);if(COR)floorT.repeat.set(RDF?LX*1.08:LX/2.6,RDF?2.2:.8);
var shT=cvs(128,128,function(g,w,h){var q=g.createRadialGradient(64,64,30,64,64,64);q.addColorStop(0,'rgba(40,36,30,.5)');q.addColorStop(1,'rgba(40,36,30,0)');g.fillStyle=q;g.fillRect(0,0,w,h);});
var shT2=cvs(128,128,function(g,w,h){g.filter='blur(7px)';g.fillStyle='rgba(30,27,22,.8)';g.fillRect(14,14,100,100);});
var G=new T.Group(),M=new T.Group(); S.add(G); // G = room + works, mirrored copy for the floor reflection
var picks=[];
// walls as seen by a viewer: a = left end, d = direction left->right, n = normal into room
var W=[
 {a:[-LX,-LZ],d:[1,0],n:[0,1],L:2*LX},{a:[LX,-LZ],d:[0,1],n:[-1,0],L:2*LZ},{a:[LX,LZ],d:[-1,0],n:[0,-1],L:2*LX},{a:[-LX,LZ],d:[0,-1],n:[1,0],L:2*LZ},
 {a:[PW,-PT],d:[-1,0],n:[0,-1],L:2*PW,p:1},{a:[-PW,PT],d:[1,0],n:[0,1],L:2*PW,p:1}];if(COR)W.length=4;
var EC=false;/* red curtain on the end walls: set to COR&&!DK to bring it back */var WM=[];var OFF=0,CT=null,CTS=[];if(RDF||EC){CT=new T.TextureLoader().load('/img/salon/rideau.webp',function(t){CTS.forEach(function(c){c.image=t.image;c.needsUpdate=true;});});CT.encoding=T.sRGBEncoding;CT.wrapS=T.MirroredRepeatWrapping;CT.anisotropy=8;}
function plane(w,h,mat,wl,u,y,off){off+=OFF;var m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(wl.a[0]+wl.d[0]*u+wl.n[0]*off,y,wl.a[1]+wl.d[1]*u+wl.n[1]*off);m.rotation.y=Math.atan2(wl.n[0],wl.n[1]);return m;}
W.forEach(function(wl,wi){wl.cur=RD||(CM&&(wi===1||wi===3));wl.mat=new T.MeshBasicMaterial({side:T.DoubleSide});wl.ph=[Math.random()*6,Math.random()*6,Math.random()*6];var wm=plane(wl.L,HT,wl.mat,wl,wl.L/2,HT/2,0);
  if(wl.cur){var ct=CT.clone();ct.repeat.set(wl.L/6.15,1);ct.offset.x=Math.random();CTS.push(ct);wl.mat.map=ct;wl.mat.color.set(0xd8d8d8);}
  if(0){var gg=new T.PlaneGeometry(wl.L,HT,Math.round(wl.L*48),1),pa=gg.attributes.position;for(var i=0;i<pa.count;i++){var xm=pa.getX(i)+wl.L/2;pa.setZ(i,.075*fold(xm,wl.ph)+(pa.getY(i)<0?.012*Math.sin(xm*9):0));}wm.geometry=gg;}
  wm.userData.wl=wl;WM.push(wm);G.add(wm);
  if(EC&&(wi===1||wi===3)){var cw=wl.L-.24,ch=HT-.2,cy=.025+ch/2,ct2=CT.clone();ct2.repeat.set(cw/3.4,1);ct2.offset.x=wi*.37;CTS.push(ct2);
    var cg=new T.PlaneGeometry(cw,ch,220,6),pa=cg.attributes.position,col=new Float32Array(pa.count*3);
    for(var i=0;i<pa.count;i++){var xm=pa.getX(i)+cw/2,yn=(pa.getY(i)+ch/2)/ch,t=xm*Math.PI*2*2.35,f=.5+.5*Math.sin(t+1.2*Math.sin(t*.31+wi)+.6*Math.sin(t*.13+2*wi)),amp=.035+.075*(1-yn*.75);
      pa.setZ(i,amp*f);if(yn<.01)pa.setY(i,pa.getY(i)+.012*Math.sin(t*1.7));var sh=.62+.38*f;col[i*3]=col[i*3+1]=col[i*3+2]=sh;}
    cg.setAttribute('color',new T.BufferAttribute(col,3));
    var cm=plane(cw,ch,new T.MeshBasicMaterial({map:ct2,vertexColors:true,side:T.DoubleSide}),wl,wl.L/2,cy,.06);cm.geometry=cg;cm.userData.wl=wl;WM.push(cm);G.add(cm);
    G.add(plane(cw+.5,ch+.3,new T.MeshBasicMaterial({map:shT2,transparent:true,depthWrite:false,opacity:.5}),wl,wl.L/2,cy-.05,.004));
    var rod=new T.Mesh(new T.CylinderGeometry(.016,.016,cw+.16,12),new T.MeshBasicMaterial({color:0x0b0a09}));var rp=plane(1,1,wl.mat,wl,wl.L/2,.025+ch+.012,.11);rod.position.copy(rp.position);rod.rotation.y=rp.rotation.y;rod.rotation.z=Math.PI/2;G.add(rod);}
  var sk=plane(wl.L,.012,new T.MeshBasicMaterial({color:DK?0x000000:VL?0x050001:CR?0xb9a88f:0x55524c,side:T.DoubleSide}),wl,wl.L/2,.006,.002);G.add(sk);});
if(!COR)[-1,1].forEach(function(s){var e=new T.Mesh(new T.PlaneGeometry(2*PT,HT),new T.MeshBasicMaterial({color:RD?0x200002:DK?0x030303:0xdedbd4,side:T.DoubleSide}));e.position.set(s*PW,HT/2,0);e.rotation.y=s*Math.PI/2;G.add(e);});
// ceiling + light tracks (not mirrored)
var ce=new T.Mesh(new T.PlaneGeometry(2*LX,2*LZ),new T.MeshBasicMaterial({color:DK?0x010101:0xdcd9d2}));ce.rotation.x=Math.PI/2;ce.position.y=HT;S.add(ce);
if(CR)ce.material.color.set(new T.Color('#ece2d2').convertSRGBToLinear());if(VL)ce.material.color.set(new T.Color('#2e090c').convertSRGBToLinear());if(!DK&&!CR&&!VL){ce.material.color.set(0xcfccc5);(COR?[0]:[-2.9,2.9]).forEach(function(z){var pw=COR?2.0:2.4,pl=2*LX-1.6;var fr=new T.Mesh(new T.PlaneGeometry(pl+.08,pw+.08),new T.MeshBasicMaterial({color:0x8d8a84}));fr.rotation.x=Math.PI/2;fr.position.set(0,HT-.004,z);S.add(fr);var lp=new T.Mesh(new T.PlaneGeometry(pl,pw),new T.MeshBasicMaterial({color:0xffffff}));lp.rotation.x=Math.PI/2;lp.position.set(0,HT-.008,z);S.add(lp);for(var x=-pl/2+2.4;x<pl/2-1;x+=2.4){var jb=new T.Mesh(new T.PlaneGeometry(.012,pw),new T.MeshBasicMaterial({color:0xdedcd6}));jb.rotation.x=Math.PI/2;jb.position.set(x,HT-.012,z);S.add(jb);}});}
if(DK)(COR?[-.75,.75]:[-3.6,-1.5,1.5,3.6]).forEach(function(z){var tr=new T.Mesh(new T.BoxGeometry(2*LX-1.2,.04,.05),new T.MeshBasicMaterial({color:DK?0x050505:0x2a2927}));tr.position.set(0,HT-.03,z);S.add(tr);
  for(var x=-LX+1.4;x<LX-1;x+=2.2){var sp=new T.Mesh(new T.CylinderGeometry(.05,.065,.16,14),new T.MeshBasicMaterial({color:0x1c1b1a}));sp.position.set(x,HT-.15,z);sp.rotation.x=COR?(z<0?1:-1)*.5:(Math.abs(z)>2.5?(z<0?1:-1):(z<0?-1:1))*.5;S.add(sp);
    var gl=new T.Mesh(new T.CircleGeometry(.045,14),new T.MeshBasicMaterial({color:0xfffbee}));gl.position.set(x,HT-.235,z+(sp.rotation.x>0? -.04:.04));gl.rotation.x=Math.PI/2;S.add(gl);}});
// floor: semi-transparent over a mirrored copy = soft reflection
var fl=new T.Mesh(new T.PlaneGeometry(2*LX,2*LZ),new T.MeshBasicMaterial({map:floorT,transparent:true,opacity:RDF?.84:DK?.8:VL?.86:.93}));fl.rotation.x=-Math.PI/2;fl.renderOrder=2;S.add(fl);
// benches
var bm=(DK?[0x0a0a0a,0x0a0a0a,0x141413,0x050505,0x080808,0x080808]:[0x3a3733,0x3a3733,0x57534d,0x222222,0x2e2b28,0x2e2b28]).map(function(c){return new T.MeshBasicMaterial({color:c});});
(COR?[]:[[0,-2.7],[0,2.7]]).forEach(function(p){var b=new T.Mesh(new T.BoxGeometry(2.2,.42,.5),bm);b.position.set(p[0],.21,p[1]);G.add(b);
  var s=new T.Mesh(new T.PlaneGeometry(2.9,1.1),new T.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.set(p[0],.004,p[1]);s.renderOrder=3;S.add(s);});
// hang: flow the series along the walls
var ser=[],by={};D.forEach(function(o){if(!by[o.s]){by[o.s]={s:o.s,p:o.p,it:[]};ser.push(by[o.s]);}by[o.s].it.push(o);});
ser.sort(function(a,b){return b.it.length-a.it.length;});
function flow(k){var segs=W.map(function(w){return{w:w,u:.8,it:[]};}),si=0,ok=true;
  // big walls first for the big series
  var order=COR?[0,2]:[0,2,1,3,4,5];
  ser.forEach(function(s){var need=0,txd=0;s.it.forEach(function(o){need+=sz(o,k)[0]+.42*k;});if(s.it.some(function(o){return o.tx;}))need+=(TXW+.42)*k;
    var seg=null;if(COR)order.sort(function(x,y){return segs[x].u-segs[y].u;});for(var j=0;j<order.length;j++){var q=segs[order[j]];if(q.w.L-.8-q.u>=need){seg=q;break;}}
    if(!seg){ok=false;return;}
    if(seg.it.length)seg.u+=.75*k;
    s.it.forEach(function(o,i){var z=sz(o,k),tu=null;if(o.tx&&!txd){txd=1;tu=seg.u+TXW*k/2;seg.u+=(TXW+.42)*k;}seg.it.push({tu:tu,o:o,u:seg.u+z[0]/2,w:z[0],h:z[1],first:i===0,ser:s});seg.u+=z[0]+.42*k;});seg.u-=.42*k;});
  return ok?segs:null;}
function sz(o,k){var h=(o.a>1?.88:1.2)*k,pw=h*o.a;return[pw,h,pw,h];}
if(RD)OFF=.085;
var k=COR?KC:1.25,segs;while(!(segs=flow(k)))k*=.96;
var FRS={noir:[.012,'#1c1c1c','#262626','#141414','noir fin'],chene:[.022,'#b59c7e','#c7b093','#9c8468','chêne clair'],noyer:[.022,'#4b3527','#5e4433','#392619','noyer'],alu:[.013,'#a6a7a5','#c4c5c3','#868785','aluminium'],blanc:[.024,'#efede8','#f8f7f3','#d9d6cf','blanc'],or:[.022,'#a8884f','#c8a46b','#7d6337','doré'],sans:[.004,'#cfccc5','#dddad4','#b9b6af','sans cadre']};if(!FRS[FK])FK='noir';var FR=FRS[FK],L=function(h){return new T.Color(h).convertSRGBToLinear().getHex();};
var FW=RD?.034:FRM?FR[0]:.012,FD=(FRM&&FK==='sans')?.034:.045,fc=RD?[0x42240b,0x6a3f16,0x24130a]:FRM?[L(FR[1]),L(FR[2]),L(FR[3])]:[0x030303,0x050505,0x020202],fm=new T.MeshBasicMaterial({color:fc[0],side:T.DoubleSide}),fmT=new T.MeshBasicMaterial({color:fc[1],side:T.DoubleSide}),fmB=new T.MeshBasicMaterial({color:fc[2],side:T.DoubleSide}),mm=new T.MeshBasicMaterial({color:0xfbfaf6,side:T.DoubleSide});
var RY=3.35,wm_=new T.MeshBasicMaterial({color:0x6a6458,side:T.DoubleSide});
var tl=new T.TextureLoader(),left=D.length,list=[],CK={};
segs.forEach(function(sg){var wl=sg.w,sh=(wl.L-.8-sg.u)/2; // centre the run
  if(RD){var ov=cvs(64,512,function(g,w,h){var vg=g.createLinearGradient(0,0,0,h);vg.addColorStop(0,'rgba(0,0,0,.9)');vg.addColorStop(.3,'rgba(0,0,0,.25)');vg.addColorStop(.6,'rgba(0,0,0,0)');vg.addColorStop(.9,'rgba(0,0,0,.3)');vg.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=vg;g.fillRect(0,0,w,h);});
    OFF=0;G.add(plane(wl.L,HT,new T.MeshBasicMaterial({map:ov,transparent:true,depthWrite:false,side:T.DoubleSide}),wl,wl.L/2,HT/2,.006));
    var rl=new T.Mesh(new T.BoxGeometry(wl.L-.3,.028,.028),new T.MeshBasicMaterial({color:0x3a2a14}));var rp=plane(1,1,fm,wl,wl.L/2,RY,.085);rl.position.copy(rp.position);rl.rotation.y=rp.rotation.y;G.add(rl);OFF=.085;}
  else if(wl.cur){var ov2=cvs(64,512,function(g,w,h){var vg=g.createLinearGradient(0,0,0,h);vg.addColorStop(0,'rgba(0,0,0,'+(EC?.3:.85)+')');vg.addColorStop(.3,'rgba(0,0,0,'+(EC?.05:.2)+')');vg.addColorStop(.6,'rgba(0,0,0,0)');vg.addColorStop(.9,'rgba(0,0,0,'+(EC?.1:.3)+')');vg.addColorStop(1,'rgba(0,0,0,'+(EC?.3:.6)+')');g.fillStyle=vg;g.fillRect(0,0,w,h);});G.add(plane(wl.L,HT,new T.MeshBasicMaterial({map:ov2,transparent:true,depthWrite:false,side:T.DoubleSide}),wl,wl.L/2,HT/2,.006));}
  else{wl.mat.map=wallTex(wl.L,sg.it.map(function(e){return{u:e.u+sh,w:e.w,h:e.h};}),wl.ph);wl.mat.needsUpdate=true;}
  sg.it.forEach(function(e){var u=e.u+sh,y=1.52,m=.1*k,z=sz(e.o,k);
    var sd=plane(e.w+.24,e.h+.24,new T.MeshBasicMaterial({map:shT2,transparent:true,depthWrite:false,opacity:.55}),wl,u+.012,y-.035,.004);if(!DK)G.add(sd);
    G.add(plane(e.w+2*FW,e.h+2*FW,fm,wl,u,y,.03));
    [[-1,0],[1,0],[0,-1],[0,1]].forEach(function(q){var b=new T.Mesh(new T.BoxGeometry(q[0]?FW:e.w+2*FW,q[1]?FW:e.h+2*FW,FD),q[1]>0?fmT:q[1]<0?fmB:fm);var p=plane(1,1,fm,wl,u,y,FD/2);b.position.copy(p.position);b.rotation.y=p.rotation.y;b.translateX(q[0]*(e.w+FW)/2);b.translateY(q[1]*(e.h+FW)/2);G.add(b);});
    G.add(plane(e.w,e.h,mm,wl,u,y,.032));
    if(RD){var top=y+e.h/2+FW;[-1,1].forEach(function(q){G.add(plane(.006,RY-top,wm_,wl,u+q*(e.w/2-Math.min(.12,e.w*.15)),(RY+top)/2,.02));});}
    var pm=new T.MeshBasicMaterial({color:0xdddddd,side:T.DoubleSide});var ph=plane(z[2],z[3],pm,wl,u,y,.034);G.add(ph);
    tl.load(e.o.f,function(t){t.encoding=T.sRGBEncoding;t.anisotropy=8;pm.map=t;pm.color.set(0xffffff);pm.needsUpdate=true;if(--left<=D.length-8)go();},undefined,function(){--left;});
    var ck=[e.o.s,e.o.p,e.o.y,e.o.m].join('|');if(!CK[ck])CK[ck]=cvs(512,256,function(g,w,h){var sp=e.o.s.split(','),l2=[sp.slice(1).join(',').trim(),e.o.p,e.o.y].filter(Boolean).join(' · ');g.textBaseline='top';g.fillStyle=DK||VL?'#f0e2cb':'#2b2926';g.font='40px '+FF;var t1=sp[0];while(g.measureText(t1).width>w-8&&t1.length>4)t1=t1.slice(0,-2)+'…';g.fillText(t1,2,96);g.fillStyle=VL?'#c9b596':DK?'#a8a196':'#77726a';g.font='27px '+FF;g.fillText(l2,3,152);g.fillText(e.o.m||'',3,192);});
    G.add(plane(.36,.18,new T.MeshBasicMaterial({map:CK[ck],transparent:true,side:T.DoubleSide,depthWrite:false}),wl,u+e.w/2+FW+.035+.18,y-e.h/2+.09-.012,.005));
    if(e.tu!=null){var UH=1,TW=TXW*k,TH2=TW*1.45,tt=cvs(1024,1485,function(g,w,h){var X=e.o.tx,c1=DK||VL?'#f0e2cb':'#2b2926',c2=VL?'#c9b596':DK?'#a8a196':'#77726a';g.textBaseline='top';
        function wrap(t,f,mw){g.font=f;var out=[];t.split('\n').forEach(function(pl){var ind=(pl.match(/^ */)||[''])[0],ws=ZH?pl.trim().split(''):pl.trim().split(' '),l=ind;ws.forEach(function(wd){var t2=l.trim()?l+(ZH?'':' ')+wd:ind+wd;if(g.measureText(t2).width>mw&&l.trim()){out.push(l);l=ind+wd;}else l=t2;});out.push(l);});return out;}
        function lay(sc,draw){var yy=4,fd=Math.round(42*sc)+'px '+FF,fq=(ZH?'':'italic ')+Math.round(38*sc)+'px '+FF,fc2=Math.round(28*sc)+'px '+FF;
          if(X.d){wrap(X.d,fd,w-12).forEach(function(l){if(draw){g.font=fd;g.fillStyle=c1;g.fillText(l,4,yy);}yy+=58*sc;});yy+=30*sc;}
          if(X.q){wrap(X.q,fq,w-12).forEach(function(l){if(draw){g.font=fq;g.fillStyle=c1;g.fillText(l,4,yy);}yy+=(l.trim()?51:26)*sc;});yy+=16*sc;}
          if(X.c){wrap('— '+X.c,fc2,w-12).forEach(function(l){if(draw){g.font=fc2;g.fillStyle=c2;g.fillText(l,4,yy);}yy+=40*sc;});}
          return yy;}
        var sc=1;while(lay(sc,0)>h-6&&sc>.4)sc*=.96;UH=Math.min(1,(lay(sc,1)+10)/h);});
      var tm=plane(TW,TH2,new T.MeshBasicMaterial({map:tt,transparent:true,side:T.DoubleSide,depthWrite:false}),wl,e.tu+sh,y+e.h/2-TH2/2,.005);G.add(tm);tm.userData={txt:1,wl:wl,n:wl.n,pw:TW,phh:TH2*UH,pos:new T.Vector3(tm.position.x,y+e.h/2-TH2*UH/2,tm.position.z)};picks.push(tm);}
    ph.userData={pw:e.w,phh:e.h,wl:wl,o:e.o,pos:ph.position.clone(),n:wl.n,size:Math.max(e.w,e.h*1.5)};picks.push(ph);list.push(ph);
    if(e.first){var s=e.ser,lt=cvs(1024,160,function(g,w,h){g.fillStyle=DK||VL?'#f0e2cb':'#2b2926';g.font='52px '+FF;g.textBaseline='top';g.fillText(s.s.split(',')[0],4,8);g.fillStyle=VL?'#c9b596':DK?'#9a9388':'#807b72';g.font='30px '+FF;g.fillText((s.s.split(',')[1]?s.s.split(',').slice(1).join(',').trim()+' · ':'')+s.p+(s.it[0].y?' · '+s.it[0].y:''),6,84);});
      G.add(plane(1.9,.297,new T.MeshBasicMaterial({map:lt,transparent:true,side:T.DoubleSide,depthWrite:false}),wl,(e.tu!=null?e.tu+sh-TXW*k/2:u-e.w/2)+.95,y+e.h/2+.33,.005));}
  });});
OFF=0;
M=G.clone();M.scale.y=-1;S.add(M);
// camera + movement
var P0=COR?[-LX+1.2,0,-Math.PI/2]:[-10.8,3.9,-1.05];var pos=new T.Vector3(P0[0],1.6,P0[1]),yaw=P0[2],pit=-.02,tp=null,ty=null,tpi=null,cur=-1;
function clamp(p){p.x=Math.max(-LX+.5,Math.min(LX-.5,p.x));p.z=Math.max(-LZ+.5,Math.min(LZ-.5,p.z));
  if(!COR&&Math.abs(p.x)<PW+.45&&Math.abs(p.z)<PT+.45){if(PW+.45-Math.abs(p.x)<PT+.45-Math.abs(p.z))p.x=(p.x<0?-1:1)*(PW+.45);else p.z=(p.z<0?-1:1)*(PT+.45);}}
function apply(){cam.position.copy(pos);cam.rotation.set(pit,yaw,0,'YXZ');}
function size(){if(!api.on||api.gen!==gen)return;var w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?74:58;cam.updateProjectionMatrix();}
addEventListener('resize',size);api.size=size;api.kill=function(){try{R.dispose();R.forceContextLoss();}catch(e){}};size();
var cap=$('cap');
var ZD=0,PY=1.6,FV=null,AX=-Math.PI/2,vwb=$('vw');
function vlab(){if(!COR){vwb.style.display='none';return;}vwb.textContent=FV?TX.vc:TX.vf;}
function flat(wl,x){tpx=null;ZD=2*LZ-.5;PY=1.6;FV=wl;tp=new T.Vector3(x,1.6,wl.a[1]+wl.n[1]*(2*LZ-.5));clamp(tp);ty=Math.atan2(wl.n[0],wl.n[1]);tpi=0;cap.classList.remove('on');cur=-1;vlab();}
function corr(x){tpx=null;FV=null;tp=new T.Vector3(x==null?pos.x:x,1.6,0);clamp(tp);ty=AX;tpi=-.02;cap.classList.remove('on');cur=-1;vlab();}
function zoomT(u){tpx=null;var tf=Math.tan(cam.fov*Math.PI/360),d=Math.max((u.phh+.16)/(2*tf*.84),(u.pw+.1)/(2*tf*cam.aspect*.9),1.15);d=Math.min(d,2*LZ-.5);tp=new T.Vector3(u.pos.x+u.n[0]*d,u.pos.y,u.pos.z+u.n[1]*d);ty=Math.atan2(u.n[0],u.n[1]);tpi=0;cap.classList.remove('on');cur=-1;if(COR){FV=u.wl;ZD=2*LZ-.5;vlab();}}
function goTo(i){tpx=null;cur=(i+list.length)%list.length;var u=list[cur].userData,d=Math.max(2.1,u.size*2.1);if(COR){var tf=Math.tan(cam.fov*Math.PI/360);d=Math.max((u.phh+.34)/(2*tf*.84),(u.pw+.1)/(2*tf*cam.aspect*.9),.7);d=Math.min(d,2*LZ-.5);}if(!COR&&innerWidth<innerHeight)d*=1.5;
  tp=new T.Vector3(u.pos.x+u.n[0]*d,COR?u.pos.y-.09:1.52,u.pos.z+u.n[1]*d);ty=Math.atan2(u.n[0],u.n[1]);tpi=0;if(COR){FV=u.wl;vlab();}
  $('c1').textContent=u.o.s;$('c2').textContent=[u.o.p,u.o.y,u.o.m].filter(Boolean).join(' · ');cap.classList.add('on');}
$('pv').onclick=function(){goTo(cur-1);};$('nx').onclick=function(){goTo(cur+1);};
var thb=$('th');var nxt={creme:'velours',velours:'clair',clair:'sombre',sombre:'creme'}[TH];thb.textContent='Décor : '+{creme:'velours',velours:'blanc',clair:'sombre',sombre:'crème'}[TH]+' →';var fb=$('fr');if(FRM){var ks=Object.keys(FRS),nk=ks[(ks.indexOf(FK)+1)%ks.length];fb.textContent='Cadre : '+FR[4]+' →';fb.onclick=function(){location.hash='#'+TH+'-'+nk+(COR?'':'-s');location.reload();};}else fb.style.display='none';thb.onclick=function(){location.hash='#'+nxt+'-'+FK+(COR?'':'-s');location.reload();};var sb=$('sl');sb.textContent='Plan : '+(COR?'salle':'couloir')+' →';sb.onclick=function(){location.hash='#'+TH+'-'+FK+(COR?'-s':'');location.reload();};
vlab();vwb.onclick=function(){if(FV)corr();else flat(W[0],pos.x);};
$('ov').onclick=function(){if(COR){corr(P0[0]);return;}tp=new T.Vector3(P0[0],1.6,P0[1]);ty=P0[2];tpi=-.02;cap.classList.remove('on');cur=-1;};
var ray=new T.Raycaster(),dn=null,mv=0;
function hit(e){ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:-(e.clientY/innerHeight)*2+1},cam);return ray.intersectObjects(picks.concat([fl],COR?WM:[]))[0];}
cv.addEventListener('pointerdown',function(e){vyaw=0;vf=0;dn=[e.clientX,e.clientY];mv=0;cv.setPointerCapture(e.pointerId);cv.classList.add('g');});
cv.addEventListener('pointermove',function(e){if(dn){var dx=e.clientX-dn[0],dy=e.clientY-dn[1];mv+=Math.abs(dx)+Math.abs(dy);if(mv>4){yaw+=dx*.0042;vyaw=dx*.0042*40;pit=Math.max(-.6,Math.min(.6,pit+dy*.0036));tp=ty=tpi=null;}dn=[e.clientX,e.clientY];}
  else{var h=hit(e);cv.classList.toggle('p',!!(h&&h.object!==fl&&!(FV&&h.object.userData.wl===FV&&!h.object.userData.o&&!h.object.userData.txt)));}});
cv.addEventListener('pointerup',function(e){cv.classList.remove('g');if(dn&&mv<=4){var h=hit(e);if(h){var ud=h.object.userData;if(COR){if(h.object===fl){corr(h.point.x);}else if(ud.txt){zoomT(ud);}else if(ud.o){goTo(list.indexOf(h.object));}else if(ud.wl&&ud.wl.L>2*LZ+.1){flat(ud.wl,h.point.x);}else corr();}else if(h.object===fl){tp=new T.Vector3(h.point.x,1.6,h.point.z);clamp(tp);ty=tpi=null;cap.classList.remove('on');}else if(ud.txt)zoomT(ud);else goTo(list.indexOf(h.object));}}dn=null;hide();});
function walk(f,s){tp=ty=tpi=null;pos.x+=-Math.sin(yaw)*f+Math.cos(yaw)*s;pos.z+=-Math.cos(yaw)*f-Math.sin(yaw)*s;clamp(pos);hide();}
var vf=0,vyaw=0,vs=0,tpx=null;
cv.addEventListener('wheel',function(e){e.preventDefault();hide();var m=e.deltaMode?30:1;if(COR&&FV&&tp){ZD=Math.abs(tp.z-FV.a[1]);PY=tp.y;pos.x=pos.x+(tp.x-pos.x)*.0;tpx=tp.x;tp=null;cap.classList.remove('on');cur=-1;}if(COR&&e.ctrlKey&&FV){ZD=Math.max(.45,Math.min(2*LZ-.5,ZD*Math.exp(e.deltaY*m*.012)));if(ZD>2*LZ-.6)PY=1.6;ty=Math.atan2(FV.n[0],FV.n[1]);tpi=0;return;}if(COR&&FV&&ZD<2*LZ-.6){ty=Math.atan2(FV.n[0],FV.n[1]);tpi=0;PY=Math.max(.35,Math.min(HT-.35,PY-e.deltaY*m*.0011*ZD));vf+=e.deltaX*m*.014*ZD/3.7;return;}if(COR){tp=null;tpi=FV?0:-.02;ty=FV?Math.atan2(FV.n[0],FV.n[1]):AX;var dd=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;vf+=(FV?dd:(Math.abs(e.deltaY)>Math.abs(e.deltaX)?-e.deltaY:e.deltaX))*m*.014;return;}tp=ty=tpi=null;
  if(e.ctrlKey){vf+=-e.deltaY*m*.06;return;}
  vf+=-e.deltaY*m*.014;vyaw+=-e.deltaX*m*.0045;},{passive:false});
cv.addEventListener('gesturestart',function(e){e.preventDefault();});cv.addEventListener('gesturechange',function(e){e.preventDefault();});
addEventListener('keydown',function(e){if(api.on&&api.gen===gen&&e.key==='Escape'&&COR&&FV){if(ZD<2*LZ-.6||tp)flat(FV,pos.x);else corr();}});var keys={};addEventListener('keydown',function(e){if(!api.on||api.gen!==gen)return;keys[e.key]=1;if(cur>=0&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&cap.classList.contains('on')&&tp===null){}});addEventListener('keyup',function(e){keys[e.key]=0;});
var hid=0;function hide(){if(!hid){hid=1;setTimeout(function(){$('hint').style.opacity=0;},1500);}}
var started=0;function go(){if(started)return;started=1;var l=$('ld');l.style.opacity=0;setTimeout(function(){l.remove();},700);}
setTimeout(go,6000);
var last=performance.now();
(function loop(now){if(api.gen!==gen)return;requestAnimationFrame(loop);if(!api.on){last=now;return;}var dt=Math.min(.05,(now-last)/1000);last=now;
  var f=(keys.ArrowUp||keys.w||keys.z?1:0)-(keys.ArrowDown||keys.s?1:0),t=(keys.ArrowLeft||keys.a||keys.q?1:0)-(keys.ArrowRight||keys.d?1:0);
  var sd=(keys.e?1:0)-(keys.a&&keys.Shift?1:0);
  if(COR){f=FV?f-t:f-t*0;if(FV)f=-t+0*f;else f=f;t=0;if(f){tp=null;ty=FV?Math.atan2(FV.n[0],FV.n[1]):AX;}}
  if(f){vf+=(f*4.2-vf)*Math.min(1,dt*8);if(!COR)tp=ty=tpi=null;hide();}
  if(t){vyaw+=(t*2.1-vyaw)*Math.min(1,dt*8);tp=ty=tpi=null;hide();}
  vf=Math.max(-7,Math.min(7,vf));vyaw=Math.max(-3.5,Math.min(3.5,vyaw));
  if(COR){if(!tp){if(Math.abs(vf)>.003)pos.x+=(FV?FV.n[1]:1)*vf*dt;var zt=FV?FV.a[1]+FV.n[1]*ZD:0;pos.z+=(zt-pos.z)*(1-Math.exp(-dt*3));pos.y+=((FV?PY:1.6)-pos.y)*(1-Math.exp(-dt*3));if(tpx!=null){pos.x+=(tpx-pos.x)*(1-Math.exp(-dt*3));if(Math.abs(tpx-pos.x)<.01||Math.abs(vf)>.05)tpx=null;}clamp(pos);}}
  else if(!tp&&Math.abs(vf)>.003){var px=pos.x,pz=pos.z;pos.x+=-Math.sin(yaw)*vf*dt;pos.z+=-Math.cos(yaw)*vf*dt;clamp(pos);}
  if(ty===null&&!dn&&Math.abs(vyaw)>.002)yaw+=vyaw*dt;
  var dmp=Math.exp(-dt*5.5);if(!f)vf*=dmp;if(!t)vyaw*=dn?0:dmp;
  var e=1-Math.exp(-dt*1.7);
  if(tp){var dd=pos.distanceTo(tp),stp=Math.min(dd,Math.max(.4,Math.min(3.2,dd*1.6))*dt);if(dd>1e-4)pos.addScaledVector(tp.clone().sub(pos).normalize(),stp);if(dd<.01&&ty===null)tp=null;}
  if(ty!==null){var d=((ty-yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;yaw+=d*e;}
  if(tpi!==null)pit+=(tpi-pit)*e;
  apply();R.render(S,cam);})(last);
api.go=goTo;api.LX=LX;api.at=function(k,d,o){for(var i=0;i<list.length;i++){var u=list[i].userData;if(u.o.k===k){pos.set(u.pos.x+u.n[0]*d-u.n[1]*(o||0),1.6,u.pos.z+u.n[1]*d+u.n[0]*(o||0));yaw=Math.atan2(u.n[0],u.n[1]);pit=0;tp=ty=tpi=null;return i;}}return -1;};api.set=function(x,z,y,p){pos.set(x,1.6,z);yaw=y;pit=p||0;tp=ty=tpi=null;};

  $('ov').textContent=TX.ov;
  return true;
};
})();
