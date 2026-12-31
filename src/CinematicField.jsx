import { useEffect, useRef } from "react";

function rng(seed=95){return()=>((seed=(seed*16807)%2147483647)-1)/2147483646;}

// Perspective-projected star flight with moving depth and a subtle pointer camera.
// The canvas is decorative, stops drawing when offscreen, and has a static motion-off mode.
export default function CinematicField({ theme, motion }) {
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current, ctx=canvas?.getContext("2d");
    if(!ctx)return;
    const random=rng(), stars=Array.from({length:135},()=>({
      a:random()*Math.PI*2, r:.25+random()*1.75, z:.1+random()*4,
      speed:.12+random()*.18, size:.45+random()*1.25, tint:random()>.5
    }));
    const color=theme==="light"?["64,83,140","108,87,167"]:["166,182,251","106,154,255"];
    let w=1,h=1, dpr=1, raf=0, visible=true, last=0, dx=0,dy=0,tx=0,ty=0;
    const frame=(timestamp=0)=>{
      const dt=last?Math.min(.04,(timestamp-last)/1000):0;last=timestamp;
      dx+=(tx-dx)*.035;dy+=(ty-dy)*.035;
      ctx.clearRect(0,0,w,h);
      const cx=w*.5+dx*21,cy=h*.48+dy*15, scale=Math.min(w,h)*.65;
      for(const s of stars){
        if(motion){s.z-=dt*s.speed;if(s.z<.09)s.z=4.1;}
        const k=1/(s.z+.45);
        const x=cx+Math.cos(s.a)*s.r*scale*k, y=cy+Math.sin(s.a)*s.r*scale*k*.75;
        if(x<0||x>w||y<0||y>h)continue;
        const fade=Math.min(1,s.z/1.3);
        const opacity=(.16+.48*k)*fade*(theme==="light"?.58:1);
        ctx.fillStyle=`rgba(${color[s.tint?0:1]},${opacity})`;
        if(motion&&s.z<1.4){const tail=1/(s.z+.56);ctx.strokeStyle=`rgba(${color[s.tint?0:1]},${opacity*.64})`;ctx.lineWidth=.75;ctx.beginPath();ctx.moveTo(cx+Math.cos(s.a)*s.r*scale*tail,cy+Math.sin(s.a)*s.r*scale*tail*.75);ctx.lineTo(x,y);ctx.stroke();}
        ctx.beginPath();ctx.arc(x,y,Math.min(2.4,s.size*k),0,Math.PI*2);ctx.fill();
      }
    };
    const resize=()=>{w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(devicePixelRatio||1,1.6);canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);frame();};
    const loop=(t)=>{if(visible&&!document.hidden)frame(t);else last=t;raf=requestAnimationFrame(loop)};
    const host=canvas.parentElement;
    const pointer=e=>{if(e.pointerType==="touch")return;const r=host.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;};
    const reset=()=>{tx=0;ty=0};
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});io.observe(canvas);
    host.addEventListener("pointermove",pointer);host.addEventListener("pointerleave",reset);
    resize();if(motion)raf=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();host.removeEventListener("pointermove",pointer);host.removeEventListener("pointerleave",reset);};
  },[theme,motion]);
  return <canvas ref={ref} className="cinematic-field" aria-hidden="true"/>;
}
