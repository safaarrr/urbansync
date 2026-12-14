/* OrbitImages (React Bits, Dominik Koch) - ported from the Urban Sync HTML build */
export function mountOrbit(root, tiles){
if(!root||!tiles||!tiles.length)return function(){};
var SAMPLES=720,FRONT_GROW=.3,BACK_SHRINK=.45,BACK_DIM=.55,INTRO_SPREAD=1.3,INTRO_FADE=.45,DRAG_THRESHOLD=5;
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))},wrapSigned=function(v){return v-Math.round(v)},easeOutQuint=function(t){return 1-Math.pow(1-t,5)};
var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')};

/* artwork for each work (inline SVG images) */
var COL=[['#FF5FA2','#7B4DFF'],['#FFD3B0','#FFB27A'],['#0e2f2b','#14533f'],['#14101F','#2a2144'],['#ffffff','#f2e8ef'],['#2a1659','#7B4DFF']],LIGHT=[0,1,0,0,1,0],F='font-family="DM Sans,Arial,sans-serif"';
function body(i){
if(i===0)return '<circle cx="150" cy="120" r="46" fill="#fff" opacity=".92"/><path d="M137 98v44l36-22z" fill="#7B4DFF"/><circle cx="30" cy="30" r="6" fill="#ff3b5c"/><text x="44" y="35" '+F+' font-size="13" fill="#fff" letter-spacing="2">REC</text><rect x="20" y="196" width="260" height="6" rx="3" fill="#fff" opacity=".35"/><rect x="20" y="196" width="150" height="6" rx="3" fill="#fff"/>';
if(i===1)return '<circle cx="262" cy="40" r="62" fill="#7B4DFF"/><text x="20" y="58" '+F+' font-size="34" font-weight="800" fill="#0B0B0D">FESTIVE</text><text x="20" y="94" '+F+' font-size="34" font-weight="800" fill="#0B0B0D">OFFER</text><text x="16" y="196" '+F+' font-size="96" font-weight="800" fill="#FF5FA2" letter-spacing="-4">20%</text>';
if(i===2)return '<rect x="20" y="26" width="150" height="38" rx="14" fill="#fff"/><text x="34" y="50" '+F+' font-size="14" fill="#0B0B0D">Is the offer on?</text><rect x="90" y="76" width="190" height="38" rx="14" fill="#25D366"/><text x="104" y="100" '+F+' font-size="14" fill="#0B0B0D">Yes! Free coffee till 6</text><rect x="20" y="126" width="140" height="38" rx="14" fill="#fff"/><text x="34" y="150" '+F+' font-size="14" fill="#0B0B0D">Booked, see you!</text>';
if(i===3)return '<text x="20" y="70" '+F+' font-size="56" font-weight="800" fill="#FF5FA2">REPS</text><rect x="20" y="104" width="260" height="30" rx="8" fill="#3a2f5c"/><rect x="34" y="104" width="100" height="30" rx="8" fill="#FF5FA2"/><rect x="20" y="144" width="260" height="30" rx="8" fill="#3a2f5c"/><rect x="110" y="144" width="120" height="30" rx="8" fill="#7B4DFF"/><rect x="20" y="184" width="260" height="30" rx="8" fill="#3a2f5c"/><rect x="60" y="184" width="140" height="30" rx="8" fill="#FFB27A"/><rect x="158" y="96" width="3" height="126" fill="#fff"/>';
if(i===4)return '<rect x="14" y="14" width="272" height="272" rx="18" fill="#fff8f3"/><rect x="14" y="14" width="272" height="34" rx="18" fill="#f3e8f1"/><circle cx="31" cy="31" r="5" fill="#FF5FA2"/><circle cx="48" cy="31" r="5" fill="#FFB27A"/><circle cx="65" cy="31" r="5" fill="#7B4DFF"/><text x="28" y="72" '+F+' font-size="12" font-weight="700" letter-spacing="2" fill="#7B4DFF">MEENAKSHI</text><text x="28" y="91" '+F+' font-size="10" letter-spacing="1.5" fill="#2A1840">BRIDAL STUDIO</text><rect x="28" y="105" width="116" height="118" rx="10" fill="#f4d8d5"/><path d="M83 119c-15 0-25 12-25 29 0 20 11 39 25 53 15-14 26-33 26-53 0-17-11-29-26-29z" fill="#b77c73"/><path d="M60 159q23-28 47 0l12 64H48z" fill="#8c3f59"/><circle cx="83" cy="144" r="13" fill="#f3c6b5"/><path d="M69 141q14-24 29 0" fill="none" stroke="#4b2637" stroke-width="7" stroke-linecap="round"/><rect x="154" y="105" width="118" height="118" rx="10" fill="#f9e8dc"/><text x="166" y="130" '+F+' font-size="10" fill="#7B4DFF" letter-spacing="1">BRIDAL</text><text x="166" y="151" '+F+' font-size="17" font-weight="800" fill="#2A1840">Beauty</text><text x="166" y="171" '+F+' font-size="17" font-weight="800" fill="#2A1840">begins</text><text x="166" y="191" '+F+' font-size="17" font-weight="800" fill="#2A1840">here.</text><rect x="28" y="235" width="244" height="28" rx="14" fill="url(#g)"/><text x="150" y="253" text-anchor="middle" '+F+' font-size="11" font-weight="700" fill="#fff">BRIDAL STUDIO WEBSITE</text>';
var H=[30,56,90,48,110,70,40,96,60,34,80,50,26],s='<rect x="20" y="24" width="124" height="26" rx="13" fill="#fff" opacity=".18"/><text x="36" y="42" '+F+' font-size="12" fill="#fff" letter-spacing="2">EP 12 \u00B7 LIVE</text>';
H.forEach(function(h,k){s+='<rect x="'+(20+k*20)+'" y="'+(140-h/2)+'" width="10" height="'+h+'" rx="5" fill="'+(k%2?'#FFB27A':'#fff')+'"/>'});
return s}
function art(i,t,sv){var c=COL[i%6],tc=LIGHT[i%6]?'#0B0B0D':'#fff';
var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/>'+body(i%6)+'<text x="20" y="246" '+F+' font-size="13" fill="'+tc+'" opacity=".75">'+esc(sv)+'</text><text x="20" y="268" '+F+' font-size="20" font-weight="800" fill="'+tc+'">'+esc(t)+'</text><text x="20" y="291" '+F+' font-size="11" font-weight="700" fill="'+tc+'" opacity=".9">Click to view ↗</text></svg>';
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}

/* engine */
function createEngine(cfg){
var query=null;
var st={lut:null,length:0,front:0,yMid:0,yHalf:1,bbox:[0,0,1,1],width:0,height:0,scale:0,size:0,items:[],lap:0,manual:0,glide:0,speed:1,drag:null,seek:null,hovered:false,hoverIndex:-1,suppressUntil:0,introStart:-1,introDone:!cfg.intro,visible:typeof IntersectionObserver==='undefined',reduced:!!(query&&query.matches),raf:0,last:0,destroyed:false};
st.speed=st.reduced?0:1;
function collect(){st.items=[].slice.call(root.querySelectorAll('[data-orbit-item]')).map(function(el){return{el:el,t:'',o:'',z:''}})}
function build(){
var path=root.querySelector('[data-orbit-path]'),length=0;
try{length=path?path.getTotalLength():0}catch(e){length=0}
if(!path||!length||!isFinite(length)){st.lut=null;return}
var lut=new Float32Array(SAMPLES*2),a=cfg.rotation*Math.PI/180,cos=Math.cos(a),sin=Math.sin(a),o=cfg.baseWidth/2,x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,front=0;
for(var i=0;i<SAMPLES;i++){var p=path.getPointAtLength(i/SAMPLES*length),dx=p.x-o,dy=p.y-o,x=o+dx*cos-dy*sin,y=o+dx*sin+dy*cos;
lut[i*2]=x;lut[i*2+1]=y;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(y>lut[front*2+1]+1e-6)front=i}
st.lut=lut;st.length=length;st.front=front/SAMPLES;st.yMid=(y0+y1)/2;st.yHalf=Math.max(1e-3,(y1-y0)/2);
var depth=clamp(cfg.depth,0,1),m=cfg.itemSize/2*(1+depth*FRONT_GROW)*Math.max(1,cfg.hoverScale)+2;
st.bbox=[x0-m,y0-m,x1+m,y1+m];
root.style.aspectRatio=String((x1-x0+m*2)/(y1-y0+m*2))}
function layout(){
st.width=root.clientWidth;st.height=root.clientHeight;if(!st.lut)return;
var b=st.bbox,sc=Math.min(st.width/(b[2]-b[0]),st.height/(b[3]-b[1]));
st.scale=sc>0&&isFinite(sc)?sc:0;st.size=cfg.itemSize*st.scale;
st.items.forEach(function(it){it.el.style.width=st.size+'px';it.el.style.height=st.size+'px'})}
function sample(u){var f=(((u%1)+1)%1)*SAMPLES,i0=Math.floor(f)%SAMPLES,i1=(i0+1)%SAMPLES,t=f-Math.floor(f),l=st.lut;
return[l[i0*2]+(l[i1*2]-l[i0*2])*t,l[i0*2+1]+(l[i1*2+1]-l[i0*2+1])*t]}
function progress(){return st.lap*(cfg.direction==='reverse'?-1:1)+st.manual}
function offsetOf(i,n){return cfg.fill?i/Math.max(1,n):(-i*cfg.itemSize*1.3)/Math.max(1,st.length)}
function write(it,k,prop,v){if(it[k]!==v){it[k]=v;it.el.style[prop]=v}}
function render(now){
if(!st.lut||!st.scale)return;
var p=progress(),n=st.items.length,depth=clamp(cfg.depth,0,1),b=st.bbox,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,half=st.size/2,intro=st.introStart>=0,el=intro?(now-st.introStart)/1000:0,
spread=intro?easeOutQuint(clamp(el/INTRO_SPREAD,0,1)):1,appear=intro?clamp(el/INTRO_FADE,0,1):1;
for(var i=0;i<n;i++){var it=st.items[i],u=p+offsetOf(i,n);
if(intro)u=st.front+wrapSigned(u-st.front)*spread;
var pt=sample(u),d=clamp((pt[1]-st.yMid)/st.yHalf,-1,1),w=(d+1)/2,scale=1+depth*(FRONT_GROW*w-BACK_SHRINK*(1-w)),opacity=1-depth*BACK_DIM*(1-w);
if(intro){scale*=.7+.3*appear;opacity*=appear*appear*(3-2*appear)}
var sx=(pt[0]-cx)*st.scale+st.width/2-half,sy=(pt[1]-cy)*st.scale+st.height/2-half,z=depth>0?(d<=0?10+Math.round((d+1)*80):110+Math.round(d*80)):1;
if(i===st.hoverIndex)z+=200;
write(it,'t','transform','translate3d('+sx.toFixed(2)+'px, '+sy.toFixed(2)+'px, 0px) scale('+scale.toFixed(4)+')');
write(it,'o','opacity',opacity>.999?'':opacity.toFixed(3));
write(it,'z','zIndex',String(z))}}
function frame(now){
st.raf=0;if(st.destroyed)return;
var dt=st.last?clamp((now-st.last)/1000,0,.1):0;st.last=now;var busy=false;
if(st.lut&&st.scale&&st.introStart===-1&&!st.introDone&&st.visible){
if(cfg.intro&&!st.reduced)st.introStart=now;else st.introDone=true;
root.removeAttribute('data-intro')}
if(st.introStart>=0){if((now-st.introStart)/1000>=INTRO_SPREAD){st.introStart=-2;st.introDone=true}else busy=true}
var want=st.reduced?0:st.hovered?clamp(cfg.hoverSpeed,0,1):1;
if(st.speed!==want){st.speed+=(want-st.speed)*(1-Math.exp(-dt/.35));if(Math.abs(st.speed-want)<.002)st.speed=want;busy=true}
if(st.speed>0&&cfg.duration>0){st.lap+=dt*st.speed/cfg.duration;busy=true}
if(st.drag&&st.drag.active)busy=true;
else if(st.seek){st.seek.t=Math.min(1,st.seek.t+dt/st.seek.dur);var e=st.seek.t<.5?4*Math.pow(st.seek.t,3):1-Math.pow(-2*st.seek.t+2,3)/2;st.manual=st.seek.from+st.seek.delta*e;if(st.seek.t>=1)st.seek=null;busy=true}
else if(st.glide){st.manual+=st.glide*dt;st.glide*=Math.exp(-dt/.7);if(Math.abs(st.glide)<.0004)st.glide=0;busy=true}
render(now);
var whole=Math.floor(st.lap);if(whole)st.lap-=whole;
if(!st.drag&&!st.seek)st.manual-=Math.floor(st.manual);
if(busy&&st.visible&&!st.destroyed)st.raf=requestAnimationFrame(frame)}
function wake(){if(st.raf||st.destroyed||!st.visible)return;st.last=0;st.raf=requestAnimationFrame(frame)}
function local(e){var r=root.getBoundingClientRect(),k=root.offsetWidth?r.width/root.offsetWidth||1:1;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]}
function dragRate(){if(!st.lut||!st.scale)return 0;var a=sample(st.front-3/SAMPLES),b=sample(st.front+3/SAMPLES),along=(b[0]-a[0])/(6/SAMPLES)*st.scale,floor=st.length*st.scale*.35;return Math.abs(along)<floor?(Math.sign(along||1))*floor:along}
function itemIndex(t){var el=t instanceof Element?t.closest('[data-orbit-item]'):null;return el&&root.contains(el)?Number(el.getAttribute('data-orbit-item')):-1}
function toFront(i){if(!st.lut||i<0)return;var u=progress()+offsetOf(i,st.items.length),d=wrapSigned(st.front-u);st.glide=0;st.seek={from:st.manual,delta:d,t:0,dur:.45+Math.abs(d)*1.4};wake()}
function onEnter(){st.hovered=true;wake()}
function onLeave(){st.hovered=false;st.hoverIndex=-1;wake()}
function onOver(e){var i=itemIndex(e.target);if(i!==st.hoverIndex){st.hoverIndex=i;if(st.lut)render(performance.now())}}
function onDown(e){if(!cfg.draggable||(e.pointerType==='mouse'&&e.button!==0))return;if(e.target instanceof Element&&e.target.closest('[data-orbit-center]'))return;var l=local(e);st.drag={id:e.pointerId,x:l[0],y:l[1],active:false,samples:[],rate:dragRate(),anchor:0,manual:0}}
function onMove(e){var d=st.drag;if(!d||e.pointerId!==d.id)return;var l=local(e),along=l[0]-d.x;
if(!d.active){if(Math.abs(along)<DRAG_THRESHOLD)return;if(Math.abs(l[1]-d.y)>Math.abs(along)){st.drag=null;return}
d.active=true;d.anchor=along;d.manual=st.manual;st.seek=null;st.glide=0;try{root.setPointerCapture(e.pointerId)}catch(x){}root.setAttribute('data-dragging','')}
if(d.rate)st.manual=d.manual+(along-d.anchor)/d.rate;
var now=performance.now();d.samples.push([now,along]);while(d.samples.length>2&&now-d.samples[0][0]>100)d.samples.shift();wake()}
function endDrag(e,cancelled){var d=st.drag;if(!d||e.pointerId!==d.id)return;st.drag=null;if(!d.active)return;
root.removeAttribute('data-dragging');try{root.releasePointerCapture(e.pointerId)}catch(x){}
var now=performance.now();st.suppressUntil=now+400;var s=d.samples;
if(!cancelled&&s.length>1&&d.rate){var a=s[0],b=s[s.length-1];if(b[0]>a[0]&&now-b[0]<80)st.glide=clamp((b[1]-a[1])/(b[0]-a[0])*1000/d.rate,-3,3)}
wake()}
function onUp(e){endDrag(e,false)}function onCancel(e){endDrag(e,true)}
function openProject(i){
if(i===4){window.open('https://meenakshibridals.com/','_blank','noopener,noreferrer');return}
var src=i===0?'/projects/videos/Men's Wear Shop(1).mp4':i===5?'/projects/videos/Promotion.mp4':null;
if(!src)return;
var old=document.getElementById('orbit-project-dialog');if(old)old.remove();
var dialog=document.createElement('dialog');dialog.id='orbit-project-dialog';
dialog.style.cssText='width:min(900px,92vw);max-height:90vh;padding:14px;border:1px solid rgba(127,91,181,.22);border-radius:22px;background:#fff8f3;color:#2a1840;box-shadow:0 24px 80px rgba(25,12,40,.35);';
dialog.innerHTML='<form method="dialog" style="display:flex;justify-content:flex-end;margin-bottom:8px"><button aria-label="Close video" style="border:0;border-radius:999px;padding:8px 14px;background:#2a1840;color:white;font-size:18px;cursor:pointer">×</button></form><video controls playsinline style="display:block;width:100%;max-height:76vh;border-radius:14px;background:#100b18"></video>';
var video=dialog.querySelector('video');video.src=src;
dialog.addEventListener('close',function(){video.pause();video.removeAttribute('src');video.load();dialog.remove()});
dialog.addEventListener('click',function(ev){if(ev.target===dialog)dialog.close()});
document.body.appendChild(dialog);dialog.showModal();video.play().catch(function(){});
}
function onClick(e){if(performance.now()<st.suppressUntil){e.preventDefault();e.stopPropagation();st.suppressUntil=0;return}var i=itemIndex(e.target);if(i>=0){e.preventDefault();if(i===0||i===4||i===5)openProject(i);else if(cfg.clickToFront)toFront(i)}}
function onMotion(){st.reduced=!!(query&&query.matches);wake()}
var ev=[['pointerenter',onEnter],['pointerleave',onLeave],['pointerover',onOver],['pointerdown',onDown],['pointermove',onMove],['pointerup',onUp],['pointercancel',onCancel],['lostpointercapture',onCancel],['click',onClick]];
ev.forEach(function(x){root.addEventListener(x[0],x[1])});
if(query&&query.addEventListener)query.addEventListener('change',onMotion);
var ro=null,io=null;
if(typeof ResizeObserver!=='undefined'){ro=new ResizeObserver(function(){layout();render(performance.now());wake()});ro.observe(root)}
if(typeof IntersectionObserver!=='undefined'){io=new IntersectionObserver(function(es){st.visible=es[es.length-1].isIntersecting;if(st.visible)wake()},{threshold:.05});io.observe(root)}
function onVis(){if(!document.hidden)wake()}
document.addEventListener('visibilitychange',onVis);window.addEventListener('resize',wake);
return{
refresh:function(){collect();build();layout();render(performance.now());wake()},
destroy:function(){st.destroyed=true;if(st.raf)cancelAnimationFrame(st.raf);
ev.forEach(function(x){root.removeEventListener(x[0],x[1])});
if(query&&query.removeEventListener)query.removeEventListener('change',onMotion);
document.removeEventListener('visibilitychange',onVis);window.removeEventListener('resize',wake);
if(ro)ro.disconnect();if(io)io.disconnect();root.removeAttribute('data-dragging')}}}

/* mount (desktop and mobile settings) */
var BASE={baseWidth:1400,rotation:-4,duration:42,direction:'normal',fill:true,depth:.85,itemRadius:16,shadow:.3,hoverScale:1.08,hoverSpeed:.3,draggable:true,clickToFront:true,intro:true};
var DESK={radiusX:560,radiusY:130,itemSize:230},MOB={radiusX:230,radiusY:140,itemSize:240};
var mq=window.matchMedia('(max-width:700px)'),eng=null,first=true;
function mount(){
if(eng){eng.destroy();eng=null}
var c=mq.matches?MOB:DESK,cfg={};for(var k in BASE)cfg[k]=BASE[k];for(k in c)cfg[k]=c[k];cfg.intro=first;
var m=cfg.baseWidth/2,path='M '+(m-cfg.radiusX)+' '+m+' A '+cfg.radiusX+' '+cfg.radiusY+' 0 1 0 '+(m+cfg.radiusX)+' '+m+' A '+cfg.radiusX+' '+cfg.radiusY+' 0 1 0 '+(m-cfg.radiusX)+' '+m;
root.style.setProperty('--orbit-radius',(cfg.itemRadius/cfg.itemSize*100)+'%');root.style.setProperty('--orbit-shadow',String(cfg.shadow));root.style.setProperty('--orbit-hover-scale',String(cfg.hoverScale));
root.style.aspectRatio=String((cfg.radiusX*2+cfg.itemSize*1.6)/(cfg.radiusY*2+cfg.itemSize*1.6));
if(cfg.intro)root.setAttribute('data-intro','');else root.removeAttribute('data-intro');
var h='<svg class="orbit-path-svg" preserveAspectRatio="none" style="z-index:0;visibility:hidden" aria-hidden="true"><path data-orbit-path d="'+path+'" fill="none" transform="rotate('+cfg.rotation+' '+m+' '+m+')"/></svg>';
tiles.forEach(function(t,i){h+='<div class="orbit-item" data-orbit-item="'+i+'" data-clickable><div class="orbit-item-inner"><img class="orbit-image" src="'+art(i,t[0],t[1])+'" alt="'+esc(t[0])+'" draggable="false" decoding="async"></div></div>'});
h+='<div class="orbit-center-content" data-orbit-center><div class="orb-c"><b>Our work</b><span>Drag to spin &middot; click a work to view</span></div></div>';
root.innerHTML=h;eng=createEngine(cfg);eng.refresh();first=false}
mount();
if(mq.addEventListener)mq.addEventListener('change',mount);
return function(){if(mq.removeEventListener)mq.removeEventListener('change',mount);if(eng){eng.destroy();eng=null}root.innerHTML=''};
}
