import { useEffect, useRef, useState } from "react";
import python from "./assets/tech/python.svg";
import react from "./assets/tech/react.svg";
import javascript from "./assets/tech/javascript.svg";
import csharp from "./assets/tech/csharp.svg";
import java from "./assets/tech/java.svg";
import flutter from "./assets/tech/flutter.svg";
import dart from "./assets/tech/dart.svg";
import fastapi from "./assets/tech/fastapi.svg";
import nodejs from "./assets/tech/nodejs.svg";
import mysql from "./assets/tech/mysql.svg";
import firebase from "./assets/tech/firebase.svg";
import git from "./assets/tech/git.svg";
import html from "./assets/tech/html5.svg";
import css from "./assets/tech/css3.svg";

const technologies = [
  ["Python",python],["React.js",react],["JavaScript",javascript],["C#",csharp],
  ["Java",java],["Flutter",flutter],["Dart",dart],["FastAPI",fastapi],
  ["Node.js",nodejs],["MySQL",mysql],["Firebase",firebase],["Git",git],
  ["HTML5",html],["CSS3",css],
];

function seededRandom() {
  let seed=712;
  return ()=>((seed=seed*16807%2147483647)-1)/2147483646;
}

function GalaxyDust({motion,theme}) {
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas?.getContext("2d");
    if(!ctx)return;
    const random=seededRandom();
    const particles=Array.from({length:400},(_,i)=>{
      const distance=.17+random()*.81;
      return {r:distance,angle:i%3*Math.PI*2/3+distance*4.5+(random()-.5)*(.4+distance*.6),jitter:(random()-.5)*.08,
        size:.5+random()*1.4,alpha:.13+random()*.6,twinkle:random()*Math.PI*2,tint:random()>.46};
    });
    let width=1,height=1,raf=0,time=0,last=0,visible=true;
    const colors=theme==="light"?["43,92,175","113,74,192"]:["145,195,255","171,127,255"];
    const draw=()=>{
      ctx.clearRect(0,0,width,height);
      const rx=width*.47,ry=height*.46;
      for(const p of particles){
        const a=p.angle+time*.045, x=width/2+Math.cos(a)*p.r*rx,
          y=height/2+Math.sin(a)*p.r*ry+p.jitter*height;
        const alpha=p.alpha*(.71+.29*Math.sin(p.twinkle+time*.9));
        ctx.fillStyle="rgba("+colors[p.tint?0:1]+","+alpha+")";
        ctx.beginPath();ctx.arc(x,y,p.size*(width<500?.75:1),0,Math.PI*2);ctx.fill();
      }
    };
    const resize=()=>{
      width=canvas.clientWidth;height=canvas.clientHeight;
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);draw();
    };
    const tick=t=>{if(last&&visible&&!document.hidden){time+=Math.min(.04,(t-last)/1000);draw();}last=t;raf=requestAnimationFrame(tick);};
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});io.observe(canvas);
    resize();if(motion)raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();};
  },[motion,theme]);
  return <canvas className="galaxy-dust" ref={ref} aria-hidden="true"/>;
}

export default function TechGalaxy({portrait,theme,motion}) {
  const [selected,setSelected]=useState(null);
  const [hovered,setHovered]=useState(null);
  const current=hovered||selected;
  return <div className="tech-galaxy" role="group" aria-label="Technology galaxy — select a technology to identify it">
    <div className="galaxy-nebula" aria-hidden="true"/>
    <GalaxyDust theme={theme} motion={motion}/>
    <div className="galaxy-trail trail-one" aria-hidden="true"/><div className="galaxy-trail trail-two" aria-hidden="true"/>
    <div className="galaxy-trail trail-three" aria-hidden="true"/>
    <div className="galaxy-orbit-line" aria-hidden="true"/>
    <div className="galaxy-core">
      <div className="galaxy-profile-frame"><img src={portrait} alt="Shangethana Puvaneswaran"/></div>
      <div className="galaxy-profile-ring" aria-hidden="true"/>
      <div className={"galaxy-skill-caption"+(current?" active":"")} aria-live="polite">{current||"Technology stack"}</div>
    </div>
    <div className="galaxy-orbit" onPointerLeave={()=>setHovered(null)}>
      {technologies.map(([name,icon],i)=>{
        const a=(i/technologies.length)*Math.PI*2;
        return <button type="button" key={name} className="tech-planet" aria-pressed={selected===name} aria-label={name} title={name}
          style={{"--orbit-start":i/technologies.length*100+"%","--fallback-x":50+Math.cos(a)*43+"%","--fallback-y":50+Math.sin(a)*40+"%"}}
          onPointerEnter={e=>{if(e.pointerType==="mouse")setHovered(name)}} onPointerLeave={()=>setHovered(null)}
          onFocus={()=>setHovered(name)} onBlur={()=>setHovered(null)}
          onClick={()=>setSelected(v=>v===name?null:name)}>
          <img src={icon} alt="" draggable="false"/>
        </button>;
      })}
    </div>
  </div>;
}
