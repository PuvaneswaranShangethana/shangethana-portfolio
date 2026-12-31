import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight, ArrowDown, ArrowLeft, ArrowRight, GitFork, Network,
  Mail, Copy, Menu, X, ShieldCheck, Globe2, BusFront, Cross, Code2,
  BrainCircuit, Layers3, Database, Wrench, GraduationCap, Award,
  MapPin, Check, Search, Moon, Sun, ExternalLink, ChevronRight
} from "lucide-react";
import portrait from "./assets/profile/profile-1.png";
import initialProjects from "./data/projects.json";
import CinematicField from "./CinematicField";
import TechGalaxy from "./TechGalaxy";

const links=[["Projects","projects"],["Skills","skills"],["Education","education"],["About","about"],["Contact","contact"]];
const github="https://github.com/PuvaneswaranShangethana";
const linkedin="https://www.linkedin.com/in/shangethana";
const email="shangethana@gmail.com";
const gmailDraft="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(email);
const resumeUrl = import.meta.env.BASE_URL + "Shangethana_Puvaneswaran_ATS_CV.pdf";
const icons={shield:ShieldCheck,globe:Globe2,bus:BusFront,medical:Cross,code:Code2};
const skillGroups=[
  {name:"AI & intelligent systems",icon:BrainCircuit,skills:["Python","Generative AI","Gemini AI","Conversational AI","AI integration","FastAPI"]},
  {name:"Full-stack development",icon:Layers3,skills:["React.js","JavaScript","HTML","CSS","Node.js","Express.js","Bootstrap","REST APIs","PHP"]},
  {name:"Mobile & connected devices",icon:Code2,skills:["Flutter","Dart","Android","ESP32","IoT","Bluetooth Low Energy"]},
  {name:"Databases & desktop",icon:Database,skills:["C#","Java","SQL","MySQL","SQL Server",".NET","Windows Forms","ADO.NET","Firebase","Firestore"]},
  {name:"Engineering practices",icon:Wrench,skills:["Git","GitHub","Object-Oriented Programming","Database Design","Testing & Debugging","API development","Software Architecture","Figma"]},
];

function getPref(key,fallback){try{return localStorage.getItem(key)??fallback;}catch{return fallback;}}
function setPref(key,value){try{localStorage.setItem(key,value);}catch{/* storage may be disabled */}}
function Brand(){return <a href="#home" className="brand" aria-label="Shangethana Puvaneswaran home"><span className="monogram"><span>S</span><i/></span><span className="brand-name">SHANGETHANA<span>PUVANESWARAN</span></span></a>;}
function Action({href,children,primary=false,external=false}){return <a className={"action "+(primary?"action-primary":"action-secondary")} href={href} {...(external?{target:"_blank",rel:"noopener noreferrer"}:{})}>{children}</a>;}
function SceneHeading({label,title,accent,children}){return <div className="scene-heading reveal"><div className="eyebrow"><span/> {label}</div><h2>{title} <em>{accent}</em></h2>{children}</div>;}
function Hero({theme,motion,location}){
  const host=useRef(null);
  function tilt(e){if(!motion||e.pointerType==="touch")return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--px",((e.clientX-r.left)/r.width-.5)*15+"px");e.currentTarget.style.setProperty("--py",((e.clientY-r.top)/r.height-.5)*10+"px");}
  function reset(){host.current?.style.setProperty("--px","0px");host.current?.style.setProperty("--py","0px");}
  return <section className="hero film-scene" id="home" ref={host} onPointerMove={tilt} onPointerLeave={reset}>
    <div className="hero-image" aria-hidden="true"/><div className="hero-portal" aria-hidden="true"><i/><i/><i/></div><div className="hero-wash" aria-hidden="true"/><CinematicField theme={theme} motion={motion}/><div className="film-grain" aria-hidden="true"/><div className="film-shutter top" aria-hidden="true"/><div className="film-shutter bottom" aria-hidden="true"/>
    <div className="hero-inner shell">
      <div className="hero-topline"><span className="availability"><i/> Available for internships & junior roles</span><span className="location" title={location} style={{maxWidth:"45%",textAlign:"right"}}><MapPin size={14} style={{flexShrink:0}}/> <span>{location}</span></span></div>
      <div className="hero-center">
        <div className="hero-overline"><span/> SOFTWARE ENGINEERING <i/> ARTIFICIAL INTELLIGENCE <span/></div>
        <TechGalaxy portrait={portrait} theme={theme} motion={motion}/>
        <h1><span className="hero-title-main"><span>SHANGETHANA</span></span><span className="hero-title-surname"><span>PUVANESWARAN</span></span></h1>
        <p className="hero-role">Aspiring AI Software Engineer <span>·</span> Full-Stack Developer</p>
        <p className="hero-description">Intelligent applications. Thoughtful engineering. Real-world solutions.</p>
        <div className="actions hero-actions"><Action href="#projects" primary>Explore my work <ArrowUpRight size={19}/></Action><Action href="#contact">Get in touch <ChevronRight size={17}/></Action><Action href={resumeUrl} external>View CV <ExternalLink size={17}/></Action></div>
      </div>
      <div className="hero-bottom"><div className="hero-socials"><a href={github} target="_blank" rel="noreferrer"><GitFork size={17}/> <span>GitHub</span></a><a href={linkedin} target="_blank" rel="noreferrer"><Network size={17}/> <span>LinkedIn</span></a></div><a href="#projects" className="scroll-cue" aria-label="Scroll to projects"><span>Explore</span><ArrowDown size={19}/></a><div className="hero-bottom-right">{resumeUrl?<a href={resumeUrl} target="_blank" rel="noreferrer">View CV <ArrowUpRight size={16}/></a>:<span>Software · AI · Full-stack</span>}</div></div>
    </div>
  </section>;
}

function ProjectVisual({type,Icon}){
  return <div className={"project-visual visual-"+type} aria-hidden="true">
    <div className="visual-film"/><div className="visual-floor"/><div className="visual-light"/>
    {type==="shield"?<div className="radar-display"><div className="radar-ring rr1"/><div className="radar-ring rr2"/><div className="radar-ring rr3"/><div className="radar-cross"/><div className="radar-sweep"/><span className="radar-point p1"/><span className="radar-point p2"/><span className="radar-point p3"/><div className="project-core"><Icon size={77} strokeWidth={1.2}/></div></div>:
    type==="globe"?<div className="globe-display"><div className="globe-ball">{Array.from({length:9},(_,i)=><i key={i} className="meridian" style={{"--turn":i*20+"deg"}}/>)}{[-60,-32,0,32,60].map(a=><i key={a} className="latitude" style={{"--turn":a+"deg"}}/>)}<div className="globe-orbit"/><span className="globe-node"/></div><div className="small-core"><Icon size={41} strokeWidth={1.5}/></div></div>:
    type==="bus"?<div className="transport-display"><div className="map-plane">{Array.from({length:9},(_,i)=><i key={i}/>)}</div><div className="route route-a"/><div className="route route-b"/><span className="station st1"/><span className="station st2"/><span className="station st3"/><div className="transit-core"><Icon size={64} strokeWidth={1.35}/></div></div>:
    type==="medical"?<div className="medical-display"><div className="med-orbit"/><div className="med-square sq1"/><div className="med-square sq2"/><div className="project-core"><Icon size={74} strokeWidth={1.4}/></div><div className="med-signal">{Array.from({length:13},(_,i)=><i key={i} style={{"--delay":(-i*.08)+"s"}}/>)}</div></div>:
    <div className="generic-display"><div className="generic-orbit"/><div className="project-core"><Icon size={75} strokeWidth={1.2}/></div></div>}
    <div className="visual-scanline"/>
  </div>;
}
function Projects({projects}){
  const [category,setCategory]=useState("All");const [search,setSearch]=useState("");const [selected,setSelected]=useState(null);
  const categories=["All",...new Set(projects.map(p=>p.category))];
  const filtered=useMemo(()=>projects.filter(p=>(category==="All"||p.category===category)&&[p.name,p.description,...p.technologies].join(" ").toLowerCase().includes(search.trim().toLowerCase())),[projects,category,search]);
  const current=filtered.find(p=>p.repo===selected)||filtered[0];
  const index=filtered.indexOf(current);
  const choose=delta=>{if(filtered.length)setSelected(filtered[(index+delta+filtered.length)%filtered.length].repo);};
  const Icon=icons[current?.icon]||Code2;
  const track=useRef(null);
  useEffect(()=>{if(!current)return;const node=track.current?.querySelector("[aria-pressed=true]");if(node){const r=node.getBoundingClientRect(),p=track.current.getBoundingClientRect();if(r.left<p.left||r.right>p.right)track.current.scrollLeft+=r.left-p.left;}},[current]);
  return <section className="scene work-scene shell" id="projects">
    <SceneHeading label="SELECTED PROJECTS" title="Work in" accent="motion."><div className="section-intro"><p>Software systems, AI applications and products in development.</p><a className="inline-link" href={github+"?tab=repositories"} target="_blank" rel="noreferrer">GitHub repositories <ArrowUpRight size={17}/></a></div></SceneHeading>
    <div className="work-controls"><label className="search"><Search size={17}/><input aria-label="Search projects" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find a project"/></label><div className="filter-row" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>
    {current?<><div className={"screening-stage glass accent-"+(current.accent||"violet")} aria-live="polite">
      <div className="screening-art" key={current.repo+"art"}><ProjectVisual type={current.icon||"code"} Icon={Icon}/><span className="screen-caption">Concept illustration</span></div>
      <div className="screening-copy" key={current.repo+"copy"}><div className="project-category">{current.category} <span/> {current.status}</div><h3>{current.name}</h3><p>{current.description}</p><div className="tags">{current.technologies.map(t=><span key={t}>{t}</span>)}</div><Action href={current.url} primary external><GitFork size={18}/> View project <ArrowUpRight size={18}/></Action></div>
    </div>
    <div className="screening-nav"><div className="project-strip" ref={track} aria-label="Select project">{filtered.map(p=>{const TabIcon=icons[p.icon]||Code2;return <button key={p.repo} type="button" className={"project-tile accent-"+(p.accent||"violet")} aria-pressed={p.repo===current.repo} onClick={()=>setSelected(p.repo)}><div className="tile-icon"><TabIcon size={23}/></div><span><strong>{p.name}</strong><small>{p.category}</small></span>{p.repo===current.repo&&<span className="tile-indicator"/>}</button>})}</div><div className="screening-arrows"><button aria-label="Previous project" onClick={()=>choose(-1)} disabled={filtered.length===1}><ArrowLeft size={20}/></button><span>{index+1} / {filtered.length}</span><button aria-label="Next project" onClick={()=>choose(1)} disabled={filtered.length===1}><ArrowRight size={20}/></button></div></div></>:<div className="empty glass">No matching projects. Try a different search or category.</div>}
  </section>;
}

function Skills(){return <section id="skills" className="scene skill-scene shell"><SceneHeading label="TECHNICAL SKILLS" title="Engineering" accent="capabilities."><p className="section-summary">Technologies demonstrated through coursework and software development.</p></SceneHeading><div className="skills-layout"><div className="skill-visual glass" aria-hidden="true"><div className="skill-field"/><div className="skill-cube"><div className="cube-face front"><Code2 size={53} strokeWidth={1.4}/></div><div className="cube-face back"/><div className="cube-face right"><BrainCircuit size={47} strokeWidth={1.2}/></div><div className="cube-face left"/><div className="cube-face top"/><div className="cube-face bottom"/></div><div className="cube-orbit o1"/><div className="cube-orbit o2"/><div className="cube-orbit o3"/></div><div className="skills-list glass">{skillGroups.map(({name,icon:Icon,skills})=><article className="skill-row reveal" key={name}><div className="skill-label"><Icon size={24}/><h3>{name}</h3></div><div className="tags">{skills.map(s=><span key={s}>{s}</span>)}</div></article>)}</div></div></section>;}
function Education(){return <section id="education" className="scene shell"><SceneHeading label="EDUCATION & CERTIFICATIONS" title="Academic" accent="foundation."/><div className="timeline glass"><article className="timeline-entry reveal"><div className="timeline-icon"><GraduationCap size={30}/></div><div><div className="timeline-meta">BEng (Hons) · Top-up</div><h3>Software Engineering</h3><p>London Metropolitan University · ESOFT Metro Campus</p></div><span className="qualification-status"><Check size={15}/> Working toward formal completion</span></article><article className="timeline-entry reveal"><div className="timeline-icon"><Award size={30}/></div><div><div className="timeline-meta">Pearson BTEC Level 5 HND · 2026</div><h3>Computing (Software Engineering)</h3><p>ESOFT Metro Campus</p></div><span className="qualification-status"><Check size={15}/> Merit · Completed</span></article></div></section>;}
function About(){return <section id="about" className="scene about-scene shell"><div className="about-layout"><div className="about-art glass reveal"><div className="about-orbit"/><div className="about-orbit orbit2"/><div className="about-perspective"/><img src={portrait} alt="Shangethana Puvaneswaran" loading="lazy"/><div className="about-name"><span>SHANGETHANA</span><strong>PUVANESWARAN</strong></div></div><div className="about-copy reveal"><div className="eyebrow"><span/> ABOUT ME</div><h2>Building beyond<br/><em>boundaries.</em></h2><p>I’m Shangethana Puvaneswaran, a BEng (Hons) Software Engineering student with a Pearson BTEC HND in Computing (Software Engineering).</p><p>My work spans AI-powered applications, full-stack web systems, mobile applications and database-driven desktop software. I am developing my career in AI software engineering through practical projects and dependable engineering practices.</p><p>I’m open to internships and junior-level roles where I can contribute, grow and solve meaningful problems.</p><Action href="#contact">Let's connect <ArrowUpRight size={19}/></Action></div></div></section>;}
function Contact(){
  const [copyStatus,setCopyStatus]=useState("");
  const copiedTimer=useRef(null);
  useEffect(()=>()=>clearTimeout(copiedTimer.current),[]);
  async function copyEmail(){
    clearTimeout(copiedTimer.current);
    try{
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
      copiedTimer.current=setTimeout(()=>setCopyStatus(""),2500);
    }catch{
      setCopyStatus("error");
    }
  }
  return <section id="contact" className="contact-scene scene shell">
    <div className="contact-panel glass reveal">
      <div className="contact-light"/><div className="contact-ring"/>
      <div className="eyebrow"><span/> CONTACT <span/></div>
      <h2>Let’s build<br/><em>intelligent solutions.</em></h2>
      <p>Open to internship and junior software engineering opportunities, technical collaboration and conversations about AI-powered products.</p>
      <div className="actions">
        <Action href={linkedin} primary external><Network size={18}/> LinkedIn <ArrowUpRight size={18}/></Action>
        <Action href={gmailDraft} external><Mail size={19}/> Email me <ArrowUpRight size={17}/></Action>
        <button type="button" className="action action-secondary" onClick={copyEmail} style={{minWidth:"132px"}}>{copyStatus==="copied"?<><Check size={17}/> Copied!</>:<><Copy size={17}/> Copy email</>}</button>
        <Action href={github} external><GitFork size={18}/> GitHub <ArrowUpRight size={17}/></Action>
        {resumeUrl&&<Action href={resumeUrl} external>View CV <ExternalLink size={17}/></Action>}
      </div>
      <p style={{margin:"18px auto 0",fontSize:"13px",overflowWrap:"anywhere"}}>{email}</p>
      <span role="status" style={{position:"absolute",width:1,height:1,overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"}}>{copyStatus==="copied"?"Email copied to clipboard.":copyStatus==="error"?"Select the email address to copy it manually.":""}</span>
      {copyStatus==="error"&&<p style={{fontSize:"12px",margin:"6px auto 0"}}>Select the email address to copy it manually.</p>}
    </div>
  </section>;
}

function App(){
  const [theme,setTheme]=useState(()=>getPref("shangethana-film-mode","dark")==="light"?"light":"dark");
  const [profileLocation,setProfileLocation]=useState("Sri Lanka");
  const [reduced,setReduced]=useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [navOpen,setNavOpen]=useState(false);const [active,setActive]=useState("home");const [projects,setProjects]=useState(initialProjects);
  const motion=!reduced;
  useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");const listener=e=>setReduced(e.matches);media.addEventListener("change",listener);return()=>media.removeEventListener("change",listener);},[]);
  useEffect(()=>{document.documentElement.dataset.theme=theme;setPref("shangethana-film-mode",theme)},[theme]);
  useEffect(()=>{document.documentElement.dataset.motion=motion?"on":"off";},[motion]);
  useEffect(()=>{
    const controller=new AbortController();
    fetch(import.meta.env.BASE_URL+"data/profile.json",{signal:controller.signal,cache:"no-store"})
      .then(response=>{if(!response.ok)throw Error("Profile configuration unavailable");return response.json();})
      .then(data=>{
        if(typeof data?.location==="string"){
          const value=data.location.trim();
          if(value.length>0&&value.length<=70)setProfileLocation(value);
        }
      })
      .catch(()=>{ /* Keep the current safe default if configuration is unavailable. */ });
    return()=>controller.abort();
  },[]);
  useEffect(()=>{const c=new AbortController();fetch(import.meta.env.BASE_URL+"data/projects.json",{signal:c.signal}).then(r=>{if(!r.ok)throw Error("Unable to load projects");return r.json()}).then(data=>{if(Array.isArray(data)&&data.every(p=>p.repo&&p.name&&p.url&&Array.isArray(p.technologies)))setProjects(data)}).catch(()=>{});return()=>c.abort()},[]);
  useEffect(()=>{if(!motion)return;const els=[...document.querySelectorAll(".reveal")];const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});els.forEach(el=>{el.classList.add("will-reveal");observer.observe(el)});return()=>{observer.disconnect();els.forEach(el=>el.classList.remove("will-reveal"))};},[motion,projects]);
  useEffect(()=>{
    let raf=0;
    const scroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const doc=document.documentElement;doc.style.setProperty("--progress",Math.min(100,scrollY/Math.max(1,doc.scrollHeight-innerHeight)*100)+"%");const sections=[...document.querySelectorAll("main section[id]")];const current=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.36).at(-1);setActive(current?.id||"home");});};
    scroll();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);return()=>{cancelAnimationFrame(raf);window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);};
  },[]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><header className="header"><nav className="nav shell" aria-label="Main navigation"><Brand/><div className={"nav-links "+(navOpen?"open":"")}>{links.map(([name,id])=><a href={"#"+id} key={id} aria-current={active===id?"location":undefined} onClick={()=>setNavOpen(false)}>{name}</a>)}</div><div className="nav-actions"><button className="theme-button" type="button" aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"} aria-pressed={theme==="light"} onClick={()=>setTheme(t=>t==="dark"?"light":"dark")}>{theme==="dark"?<Sun size={19}/>:<Moon size={19}/>}<span>{theme==="dark"?"Light":"Dark"}</span></button><button className="menu-button" aria-label={navOpen?"Close menu":"Open menu"} aria-expanded={navOpen} onClick={()=>setNavOpen(!navOpen)}>{navOpen?<X/>:<Menu/>}</button></div></nav><div className="progress-line" aria-hidden="true"/></header><main id="main-content"><Hero theme={theme} motion={motion} location={profileLocation}/><Projects projects={projects}/><Skills/><Education/><About/><Contact/></main><footer className="footer shell"><Brand/><span>© {new Date().getFullYear()} · Shangethana Puvaneswaran</span><div><a aria-label="GitHub" href={github} target="_blank" rel="noreferrer"><GitFork size={18}/></a><a aria-label="LinkedIn" href={linkedin} target="_blank" rel="noreferrer"><Network size={18}/></a><a href="#home" aria-label="Back to top"><ArrowUpRight size={19}/></a></div></footer></>;
}
export default App;
