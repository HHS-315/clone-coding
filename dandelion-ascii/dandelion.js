/*
 * DANDELION — a bloom of moving code
 * Canvas script extracted from index.html (identical code, standalone).
 * Original work. Pairs with a <canvas id="field"> element.
 */

(function(){
  "use strict";
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var cv=document.getElementById('field'), ctx=cv.getContext('2d');
  var W=0,H=0,DPR=1,FS=12;
  var cx=0,cy=0,headR=0,baseX=0,baseY=0;   // cx,cy = flower-head centre
  var pts=[], N=0;
  var mouse={x:-1e5,y:-1e5,speed:0};
  var CODE=['0','1','/','\\','<','>','{','}','(',')','=','+','-','*','#','$','%','&','|',';',':','.','x','?','!','^','~'];
  var PTIP=['*','^','/','\\','x','+','\''];
  var LEDGE=['^','v','/','\\','<','>','*','x'];
  function pick(a){ return a[(Math.random()*a.length)|0]; }
  function lerp(a,b,t){ return a+(b-a)*t; }

  // green tones
  var STEM='118,168,58', LEAF='96,162,54', LEDGEC='150,200,84', BUDG='104,158,58';

  function resize(){
    DPR=Math.min(2,window.devicePixelRatio||1);
    W=innerWidth; H=innerHeight;
    cv.style.width=W+'px'; cv.style.height=H+'px';
    cv.width=Math.round(W*DPR); cv.height=Math.round(H*DPR); ctx.setTransform(DPR,0,0,DPR,0,0);
    FS=Math.max(9,Math.min(13,W/120));
    ctx.textAlign='center'; ctx.textBaseline='middle';
    cx=W*0.5; cy=H*0.44; headR=Math.min(W,H)*0.135; baseX=W*0.5; baseY=H*0.84;
    build();
  }

  // ---- point makers ----
  function petal(ang,r,ch,rn){
    pts.push({petal:true,ang:ang,r:r,rn:Math.min(1.1,rn),ch:ch,state:'on',
      x:cx+Math.cos(ang)*r,y:cy+Math.sin(ang)*r*0.98,vx:0,vy:0,a:1,sway:Math.random()*6.28,regrow:0});
  }
  function green(x,y,ch,al,col){ pts.push({stem:true,hx:x,hy:y,ch:ch,al:al,col:col,x:x,y:y,state:'stem',a:1,sway:Math.random()*6.28}); }

  function makeLeaf(bx,by,ang,len){
    var steps=Math.max(6,Math.round(len/(FS*1.1)));
    var pang=ang+1.5708;
    for(var s=1;s<=steps;s++){
      var t=s/steps;
      var vx=bx+Math.cos(ang)*len*t;
      var vy=by+Math.sin(ang)*len*t + Math.pow(t,1.7)*len*0.34;   // arch then droop
      var hw=Math.sin(t*Math.PI)*FS*1.7*(0.7+Math.random()*0.3);
      var across=Math.max(1,Math.round(hw/(FS*0.85)));
      for(var w=-across; w<=across; w++){
        var edge=(Math.abs(w)===across);
        var wob=edge? Math.sin(s*1.9)*FS*0.55 : 0;              // toothed edge
        var frac=(across===0?0:w/across);
        var px=vx+Math.cos(pang)*frac*hw + Math.cos(ang)*wob;
        var py=vy+Math.sin(pang)*frac*hw + Math.sin(ang)*wob;
        green(px,py, edge?pick(LEDGE):pick(CODE), edge?0.6:0.82, edge?LEDGEC:LEAF);
      }
    }
  }

  function build(){
    pts.length=0;
    var big=W>=760;

    // ---------- FLOWER HEAD (all glyphs) ----------
    var Ncore=big?400:210, GA=2.399963;
    for(var i=0;i<Ncore;i++){
      var r=headR*Math.sqrt((i+0.5)/Ncore), a=i*GA;
      petal(a, r, pick(CODE), r/headR);
    }
    var rays=big?54:32;
    for(i=0;i<rays;i++){
      var ra=(i/rays)*Math.PI*2 + (Math.random()-0.5)*0.04;
      var tip=headR*(1.16+Math.random()*0.36), inner=headR*0.72, ps=3;
      for(var j=1;j<=ps;j++){
        var rr=inner+(tip-inner)*(j/ps);
        petal(ra, rr, (j===ps?pick(PTIP):pick(CODE)), 1.05);
      }
    }

    // ---------- STEM (curved, thick-ish, green) ----------
    var sy=cy+headR*0.66, segs=Math.max(6,Math.round((baseY-sy)/(FS*0.95)));
    for(var s=0;s<=segs;s++){
      var tt=s/segs;
      var bx=lerp(cx,baseX,tt)+Math.sin(tt*Math.PI)*16;
      var by=lerp(sy,baseY,tt);
      var halfW=(0.9+tt*1.4)*FS*0.5;
      var cols=Math.max(2,Math.round(halfW*2/(FS*0.5)));
      for(var k=0;k<cols;k++){
        var fx=-halfW+(cols<=1?0:(k/(cols-1))*halfW*2);
        green(bx+fx,by,'|',(k===0||k===cols-1)?0.5:0.82,STEM);
      }
    }

    // ---------- BUD on a short side branch ----------
    var mt=0.40, mbx=lerp(cx,baseX,mt)+Math.sin(mt*Math.PI)*16, mby=lerp(sy,baseY,mt);
    var budX=mbx+FS*3.4, budY=mby-FS*3.0;
    for(s=0;s<=5;s++){ var bt=s/5; green(lerp(mbx,budX,bt),lerp(mby,budY,bt),'|',0.72,STEM); }
    for(i=0;i<26;i++){ var ba=Math.random()*6.28, brr=Math.random()*headR*0.30;
      green(budX+Math.cos(ba)*brr, budY+Math.sin(ba)*brr*1.25, pick(CODE), 0.78, Math.random()<0.28?'233,196,70':BUDG); }

    // ---------- LEAVES (toothed rosette at base) ----------
    var angs = big ? [-2.78,-2.32,-1.9,-1.5,-1.12,-0.72,-0.34] : [-2.5,-1.95,-1.5,-1.05,-0.5];
    for(var li=0;li<angs.length;li++){ makeLeaf(baseX,baseY-FS*0.4, angs[li], headR*(1.5+Math.random()*0.6)); }

    N=pts.length;
    var tot=document.getElementById('total'); if(tot) tot.textContent=N;
  }

  function detach(p,ex){
    if(p.state!=='on') return;
    p.state='fly';
    var ang=Math.atan2(p.y-mouse.y, p.x-mouse.x);
    var sp=12+Math.random()*16;
    p.vx=Math.cos(ang)*sp + 7 + (ex?ex.x:0);
    p.vy=Math.sin(ang)*sp - 11 + (ex?ex.y:0);
    p.spin=Math.random()*6.28;
  }
  function shockwave(power){
    for(var i=0;i<pts.length;i++){ var p=pts[i]; if(!p.petal||p.state!=='on') continue;
      var dx=p.x-cx, dy=p.y-cy, d=Math.hypot(dx,dy)||1;
      p.state='fly'; p.vx=dx/d*power; p.vy=dy/d*power-power*0.25; p.spin=Math.random()*6.28; }
  }

  var lastT=0;
  function frame(t){
    var dt=(t-lastT)||16; lastT=t; var dtf=Math.max(0.5,Math.min(2,dt/16.67));
    mouse.speed*=Math.pow(0.85,dtf);
    ctx.clearRect(0,0,W,H);

    var spin=reduce?0:Math.sin(t*0.00022)*0.05, breath=reduce?1:(1+Math.sin(t*0.0007)*0.02);
    var DET=headR*1.35, breeze=30+Math.sin(t*0.0004)*16, on=0;

    for(var i=0;i<pts.length;i++){
      var p=pts[i];

      if(p.stem){ // static green (stem / leaves / bud)
        var hx=p.hx+Math.sin(p.hy*0.012+t*0.0004+p.sway)*2;
        p.x+=(hx-p.x)*Math.min(1,0.2*dtf);
        ctx.fillStyle='rgba('+p.col+','+p.al+')';
        ctx.fillText(p.ch,p.x,p.hy);
        continue;
      }

      if(p.state==='on'){
        var a=p.ang+spin, r=p.r*breath;
        var hxp=cx+Math.cos(a)*r+(reduce?0:Math.sin(t*0.001+p.sway)*0.7);
        var hyp=cy+Math.sin(a)*r*0.98+(reduce?0:Math.cos(t*0.0012+p.sway)*0.7);
        p.x+=(hxp-p.x)*Math.min(1,0.22*dtf);
        p.y+=(hyp-p.y)*Math.min(1,0.22*dtf);
        p.a+=(1-p.a)*Math.min(1,0.06*dtf);
        if(!reduce){
          var dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy);
          if(d<DET){ var f=1-d/DET; f*=f; if(Math.random()<f*(0.028+mouse.speed*0.012)*dtf) detach(p); }
        }
        if(p.a>0.3) on++;
      }
      else if(p.state==='fly'){
        if(!reduce){
          p.vx+=breeze*0.5*dtf; p.vy+=-6*dtf;
          p.vx+=Math.sin(p.y*0.008+t*0.0009+(p.spin||0))*9*dtf;
          p.vy+=Math.cos(p.x*0.008+t*0.001)*6*dtf;
          var mx=p.x-mouse.x,my=p.y-mouse.y,d2=mx*mx+my*my,RR=140;
          if(d2<RR*RR){ var dd=Math.sqrt(d2)||1,ff=(1-dd/RR)*mouse.speed*3; p.vx+=mx/dd*ff; p.vy+=my/dd*ff; }
          p.vx*=Math.pow(0.985,dtf); p.vy*=Math.pow(0.985,dtf);
          p.x+=p.vx*dtf; p.y+=p.vy*dtf;
          p.a-=0.0035*dtf;
        } else { p.a-=0.05; }
        if(p.a<=0 || p.x<-40||p.x>W+40||p.y<-40){ p.state='gone'; p.regrow=t+2000+Math.random()*3500; p.a=0; }
      }
      else if(p.state==='gone'){
        if(t>=p.regrow){ p.state='on'; p.ch=(p.rn>1?pick(PTIP):pick(CODE)); p.x=cx+(Math.random()-0.5)*14; p.y=cy+(Math.random()-0.5)*14; p.a=0; }
        continue;
      }

      if(p.a<=0.02) continue;
      // yellow bloom: orange core -> bright yellow rim/tips
      var rn=p.rn, cr=lerp(240,255,rn)|0, cg=lerp(176,222,rn)|0, cb=lerp(52,74,rn)|0;
      var b=(0.6+(p.rn>1?0.2:0))*p.a;
      ctx.fillStyle='rgba('+cr+','+cg+','+cb+','+Math.min(1,b)+')';
      ctx.fillText(p.ch,p.x,p.y);
    }

    var cel=document.getElementById('count'); if(cel) cel.textContent=on;
    requestAnimationFrame(frame);
  }

  addEventListener('pointermove',function(e){
    var nx=e.clientX,ny=e.clientY;
    mouse.speed=Math.hypot(nx-(mouse.x<0?nx:mouse.x), ny-(mouse.y<0?ny:mouse.y));
    mouse.x=nx; mouse.y=ny;
  },{passive:true});
  addEventListener('pointerleave',function(){ mouse.x=-1e5; mouse.y=-1e5; mouse.speed=0; });
  addEventListener('pointerdown',function(e){ mouse.x=e.clientX; mouse.y=e.clientY;
    if(Math.hypot(e.clientX-cx,e.clientY-cy)<headR*1.6) shockwave(70); });

  var wi=document.getElementById('wishInput'), wh=document.getElementById('wishHint');
  if(wi){ wi.addEventListener('keydown',function(e){
    if(e.key==='Enter' && wi.value.trim()){ shockwave(140); wh.innerHTML='sent · <b>“'+wi.value.trim().replace(/[<>&]/g,'')+'”</b> — the flower will grow back.'; wi.value=''; }
  });}

  (function(){ if(reduce)return;
    var el=document.getElementById('title'), tgt=el.textContent, ch='!<>-_\\/[]{}=+*^?#$', done=Array(tgt.length).fill(false), fr=0;
    var iv=setInterval(function(){ fr++; var s='';
      for(var i=0;i<tgt.length;i++){ if(done[i]||tgt[i]===' '){s+=tgt[i];continue;}
        if(fr>i*3+(Math.random()*6)){done[i]=true;s+=tgt[i];} else s+=ch[(Math.random()*ch.length)|0]; }
      el.textContent=s; if(done.every(Boolean)){el.textContent=tgt;clearInterval(iv);} },40);
  })();

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.style.opacity=1;e.target.style.transform='none';io.unobserve(e.target);}});},{threshold:.12});
  [].forEach.call(document.querySelectorAll('.reveal'),function(el){el.style.opacity=0;el.style.transform='translateY(20px)';el.style.transition='opacity .9s ease,transform .9s ease';io.observe(el);});

  addEventListener('resize',resize);
  resize(); requestAnimationFrame(frame);
})();
