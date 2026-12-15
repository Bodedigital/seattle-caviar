// Four staggered pairs. Each pair travels one half-loop apart at the same pace.
const lanes = [0, 1, 2, 0, 2, 3, 3, 1];
const offsets = [.10, .23, .35, .48];
const baselineDelays = [0, 1.7, 3.4, 5.1, 6.8, 8.5, 10.2, 4];
const artwork = [
  { size: 28, speed: 40, direction: 1, height: 16, facing: 1, original: 1 },
  { size: 29, speed: 34, direction: -1, height: 38, facing: -1, original: 1 },
  { size: 25, speed: 45, direction: 1, height: 60, facing: 1, original: 1 },
  { size: 18, speed: 40, direction: 1, height: 20, facing: 1, original: 1 },
  { size: 21, speed: 45, direction: 1, height: 66, facing: 1, original: 1 },
  { size: 21, speed: 36, direction: -1, height: 86, facing: -1, original: 1 },
  { size: 28, speed: 36, direction: -1, height: 81, facing: -1, original: 1 },
  { size: 26, speed: 34, direction: -1, height: 44, facing: -1, original: -1 },
];
const maxSize = Math.max(...artwork.map(f => f.size));
const secondInPair = new Set([3, 7, 4, 5]);
const wrap = x => x - Math.floor(x);
const clamp = (lo, v, hi) => Math.max(lo, Math.min(hi, v));
function widthFor(W, size) {
  const factor = W <= 600 ? 1.49 : W >= 950 ? 1 : 1 + .49 * (950 - W) / 350;
  return W * size / 100 * factor;
}
function pose({i, f, W, H, t, ratio, widest = widthFor(W, maxSize), still = false, phaseTravel}) {
  const width = widthFor(W, f.size);
  const h = width * ratio;
  // Travel extends beyond both edges just far enough to conceal the wrap,
  // including the desktop pointer nudge and the original drop shadow.
  const margin = Math.max(width, widest) / 2 + (W <= 600 ? 12 : 46);
  const span = W + 2 * margin;
  const direction = f.direction < 0 ? -1 : 1;
  const lane = lanes[i] ?? i % 4;
  const slot = offsets[lane] + (secondInPair.has(i) ? .5 : i >= 8 ? wrap(i * .618) : 0);
  const start = direction === 1 ? slot : 1 - slot;
  const speed = f.speed / (artwork[i]?.speed ?? 36);
  const period = clamp(25, span / 40, 49);
  const shift = ((f.delay ?? 0) - (baselineDelays[i] ?? 0)) / period;
  const phase = wrap(start + (still ? 0 : (phaseTravel ?? t * speed / period) - shift));
  const center = direction === 1 ? -margin + span * phase : W + margin - span * phase;
  const wave = still ? 0 : Math.sin(t * .8 + i * 1.3) * 5;
  const y = clamp(8, H * f.height / 100 - h / 2 + wave, H - h - 8);
  const flip = direction === (f.original ?? artwork[i]?.original ?? 1) ? 1 : -1;
  const angle = still ? 0 : Math.sin(t * 1.7 + i) * .65;
  return {x: center - width / 2, y, width, h, flip, angle, period, speed};
}

function mountSeattleMotion({hero,cover,pause,replay,assetBase='./assets/fish/',header=null,introEnabled=true}) {
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const life=new AbortController();
  const listen=(node,event,fn,options={})=>node?.addEventListener(event,fn,{...options,signal:life.signal});
  const nodes=artwork.map((f,i)=>{
    const img=document.createElement('img');
    img.className='sea-motion-sprite'; img.alt=''; img.decoding='async';
    img.src=assetBase+'fish-'+String(i+1).padStart(2,'0')+'.png'; hero.append(img);
    return {img,travel:0,x:0,y:0};
  });
  const ratios=[99/392,99/392,87/334,105/277,118/292,118/292,99/392,87/334];
  let t=0,last=performance.now(),paused=false,frame=0,intro=0,fallback=0,inside=false,px=0,py=0;
  function draw(now) {
    const still=preference.matches;
    const dt=paused||still?0:Math.min(.06,Math.max(0,(now-last)/1000));
    last=now;t+=dt;
    const W=hero.clientWidth, offset=header?.offsetHeight??0, H=Math.max(1,hero.clientHeight-offset);
    for(let i=0;i<nodes.length;i++){
      const f=artwork[i], n=nodes[i], ratio=(n.img.naturalHeight/n.img.naturalWidth)||ratios[i];
      const p=pose({i,f,W,H,t,ratio,still,phaseTravel:n.travel});
      n.travel+=dt*p.speed/p.period;
      let tx=0,ty=0;
      if(inside&&!still&&!paused){
        const dx=p.x+p.width*.5-px,dy=p.y+offset+p.h*.5-py,dist=Math.hypot(dx,dy),reach=130+Math.min(p.width,180)*.24;
        if(dist<reach){const angle=dist>1?Math.atan2(dy,dx):i*2.39996;const amount=35*Math.pow(1-dist/reach,1.65);tx=Math.cos(angle)*amount;ty=Math.sin(angle)*amount;}
      }
      const factor=1-Math.exp(-dt/((tx||ty) ? .14 : .4));
      n.x=still?0:n.x+(tx-n.x)*factor;n.y=still?0:n.y+(ty-n.y)*factor;
      n.img.style.width=p.width+'px';
      n.img.style.transform='translate3d('+(p.x+n.x)+'px,'+(p.y+offset+n.y)+'px,0) scaleX('+p.flip+') rotate('+p.angle+'deg)';
    }
    frame=requestAnimationFrame(draw);
  }
  const stop=()=>{cancelAnimationFrame(intro);clearTimeout(fallback);cover.hidden=true;cover.style.maskImage='';cover.style.webkitMaskImage='';};
  const play=()=>{
    if(preference.matches||!CSS.supports('mask-image','radial-gradient(circle, transparent, black)'))return;
    stop(); cover.hidden=false;
    const bead=cover.querySelector('.sea-motion-bead'),start=performance.now();
    bead.style.opacity='1';bead.style.transform='scale(.68)';
    const step=now=>{
      const time=now-start,p=clamp(0,(time-170)/1040,1);
      const r=Math.hypot(cover.clientWidth,cover.clientHeight)*.51*(1-Math.pow(1-p,3));
      if(r>0){const m='radial-gradient(circle at center, transparent '+Math.max(0,r-1)+'px, black '+r+'px)';cover.style.maskImage=m;cover.style.webkitMaskImage=m;}
      bead.style.transform='scale('+(.68+.32*clamp(0,time/170,1))+')';
      bead.style.opacity=String(1-clamp(0,(time-170)/180,1));
      if(time>=1210)stop();else intro=requestAnimationFrame(step);
    };
    intro=requestAnimationFrame(step);fallback=setTimeout(stop,1450);
  };
  listen(hero,'pointermove',e=>{if(e.pointerType==='touch')return;const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;inside=true;});
  listen(hero,'pointerleave',()=>{inside=false;});
  listen(pause,'click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Resume fish motion':'Pause fish motion';});
  listen(replay,'click',play);
  listen(window,'scroll',()=>{if(scrollY>8)stop();},{passive:true});
  for(const ev of ['wheel','touchmove','keydown'])listen(window,ev,stop,{passive:true});
  listen(header,'focusin',stop);listen(hero,'focusin',stop);
  listen(preference,'change',()=>{if(preference.matches)stop();});
  let seen=false;
  try{seen=sessionStorage.getItem('seattle-bead-opening')==='1';}catch{}
  if (introEnabled && !seen && !location.hash && scrollY<8 && !preference.matches) {
    try{sessionStorage.setItem('seattle-bead-opening','1');}catch{}
    play();
  }
  draw(performance.now());
  return ()=>{life.abort();cancelAnimationFrame(frame);stop();nodes.forEach(n=>n.img.remove());};
}
