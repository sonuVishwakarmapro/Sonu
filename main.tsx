import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, CheckCircle2, ChevronDown, Clapperboard, Instagram, Layers,
  Linkedin, Mail, Menu, MessageSquare, MousePointer2, Play, Send, Volume2,
  X, Youtube, Palette, Film, Clock3
} from "lucide-react";
import { SITE_CONFIG } from "./config";
import "./styles.css";

type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  type: string;
  thumbnail: string;
  videoUrl: string;
  description: string;
  skills: string[];
};

const services = [
  { id:"01", title:"YouTube Editing", icon:<Youtube/>, desc:"Engaging long-form edits with strong pacing, storytelling, B-roll, captions, music and sound design." },
  { id:"02", title:"Shorts & Reels", icon:<Layers/>, desc:"Fast-paced short-form edits designed to grab attention and maintain viewer engagement." },
  { id:"03", title:"Motion Graphics", icon:<MousePointer2/>, desc:"Clean animations, titles, text effects, visual explanations and polished motion graphics." },
  { id:"04", title:"Sound Design", icon:<Volume2/>, desc:"Music, sound effects, dialogue cleanup and audio layering that make every scene more immersive." },
  { id:"05", title:"Color & Look", icon:<Palette/>, desc:"Clean color correction and cinematic grading to create the right mood and visual consistency." },
];

const portfolio: PortfolioItem[] = [
  { id:1, title:"Project One", category:"YOUTUBE", type:"PERSONAL PROJECT", thumbnail:"/assets/project-placeholder-1.svg", videoUrl:"", description:"Replace this with a real project description.", skills:["Storytelling","Sound Design"] },
  { id:2, title:"Project Two", category:"SHORTS", type:"SPEC EDIT", thumbnail:"/assets/project-placeholder-2.svg", videoUrl:"", description:"Replace this with a real project description.", skills:["Dynamic Editing","Motion Graphics"] },
  { id:3, title:"Project Three", category:"DOCUMENTARY", type:"PERSONAL PROJECT", thumbnail:"/assets/project-placeholder-3.svg", videoUrl:"", description:"Replace this with a real project description.", skills:["Pacing","Color Grading"] },
];

const faq = [
  ["What type of videos do you edit?","I edit YouTube long-form videos, Shorts/Reels, documentary-style edits, motion-graphics pieces and other creator or brand content."],
  ["Do you edit YouTube long-form videos?","Yes. The service can include structure, pacing, B-roll, captions, music, sound design and color work depending on the project."],
  ["Do you edit Shorts and Reels?","Yes. Short-form edits can be paced for vertical platforms with captions, punchy cuts, graphics and sound design."],
  ["How does the editing process work?","We start with the brief and footage, plan the edit, build the first cut, review feedback and deliver the approved final export."],
  ["How do I send my footage?","Use the file-sharing method we agree on for your project. The exact method can be discussed after the inquiry."],
  ["How many revisions are included?","Revision limits are project-dependent. Confirm the number of rounds in your project agreement before work begins."],
  ["How long does an edit take?","Turnaround depends on footage volume, final duration, complexity and deadline. Confirm the timeline before the project starts."],
  ["Can I send a reference video?","Yes. Reference videos are useful for understanding pacing, visual style, graphics and overall direction."],
  ["Do you provide motion graphics and sound design?","Yes, when they are part of the agreed scope. The exact level of graphics and sound work depends on the project."],
  ["How can I start a project?","Use the project inquiry form below and share your goals, footage details, references and deadline."],
];

function scrollToId(id:string){
  document.getElementById(id)?.scrollIntoView({behavior:"smooth", block:"start"});
}

function Button({children, variant="primary", onClick, type="button"}:{children:React.ReactNode;variant?:string;onClick?:()=>void;type?:"button"|"submit"}) {
  return <button type={type} onClick={onClick} className={`btn ${variant}`}>{children}</button>;
}

function SectionHeading({eyebrow,title,subtitle}:{eyebrow:string;title:string;subtitle?:string}){
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </div>;
}

function VideoModal({url,onClose,title}:{url:string;onClose:()=>void;title:string}){
  const ref=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    document.body.classList.add("modal-open");
    const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape") onClose();};
    window.addEventListener("keydown",onKey);
    ref.current?.focus();
    return ()=>{document.body.classList.remove("modal-open");window.removeEventListener("keydown",onKey);};
  },[onClose]);
  return <div className="modal" role="dialog" aria-modal="true" aria-label={`${title} video`} onMouseDown={(e)=>{if(e.target===e.currentTarget)onClose()}}>
    <button className="icon-btn modal-close" onClick={onClose} aria-label="Close video"><X/></button>
    <div className="modal-video-wrap">
      <video ref={ref} controls autoPlay playsInline src={url} aria-label={title}/>
    </div>
  </div>;
}

function App(){
  const [menu,setMenu]=useState(false);
  const [filter,setFilter]=useState("ALL");
  const [modal,setModal]=useState<{url:string;title:string}|null>(null);
  const [scrolled,setScrolled]=useState(false);
  const [submitted,setSubmitted]=useState(false);
  const [sending,setSending]=useState(false);
  const [error,setError]=useState("");
  const [showreelPlaying,setShowreelPlaying]=useState(false);

  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>30);
    window.addEventListener("scroll",fn);
    return ()=>window.removeEventListener("scroll",fn);
  },[]);

  const filtered=useMemo(()=>filter==="ALL"?portfolio:portfolio.filter(p=>p.category===filter),[filter]);

  const nav=(id:string)=>{setMenu(false);scrollToId(id);};

  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); setError(""); setSending(true);
    const form=e.currentTarget;
    const data=new FormData(form);
    if(!data.get("name") || !data.get("email") || !data.get("projectType") || !data.get("description")){
      setError("Please complete the required fields.");
      setSending(false); return;
    }
    if(!String(data.get("email")).includes("@")){
      setError("Please enter a valid email address.");
      setSending(false); return;
    }
    if(SITE_CONFIG.contactEndpoint){
      try{
        const res=await fetch(SITE_CONFIG.contactEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(data.entries()))});
        if(!res.ok) throw new Error("Request failed");
      }catch{setError("The inquiry could not be sent. Please check the contact endpoint.");setSending(false);return;}
    }
    setSubmitted(true); setSending(false); form.reset();
  }

  return <div className="site">
    <nav className={`nav ${scrolled?"scrolled":""}`}>
      <div className="container nav-inner">
        <button className="brand" onClick={()=>nav("top")} aria-label="Back to top">{SITE_CONFIG.profile.name.replace(/\[|\]/g,"") || "[YOUR NAME]"}<span>.</span></button>
        <div className="desktop-nav">
          {[
            ["Showreel","showreel"],["Work","work"],["Services","services"],["Process","process"],["About","about"],["FAQ","faq"]
          ].map(([label,id])=><button key={id} onClick={()=>nav(id)}>{label}</button>)}
          <Button variant="outline" onClick={()=>nav("contact")}>Hire Me <ArrowRight size={16}/></Button>
        </div>
        <button className="mobile-menu-btn" onClick={()=>setMenu(!menu)} aria-label={menu?"Close menu":"Open menu"}>{menu?<X/>:<Menu/>}</button>
      </div>
      <div className={`mobile-menu ${menu?"open":""}`}>
        {[
          ["Showreel","showreel"],["Work","work"],["Services","services"],["Process","process"],["About","about"],["FAQ","faq"]
        ].map(([label,id])=><button key={id} onClick={()=>nav(id)}>{label}</button>)}
        <Button onClick={()=>nav("contact")}>Hire Me <ArrowRight size={18}/></Button>
      </div>
    </nav>

    <main id="top">
      <section className="hero">
        <div className="glow blue"></div><div className="glow peach"></div>
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            {SITE_CONFIG.profile.availability && <div className="availability"><span></span> Available for New Projects</div>}
            <p className="kicker">VIDEO EDITOR</p>
            <h1>I Turn Raw <em>Footage</em> Into Stories.</h1>
            <p className="hero-text">Video Editor for YouTubers, Creators & Brands — specializing in storytelling, motion graphics, sound design and engaging edits.</p>
            <div className="hero-actions">
              <Button onClick={()=>nav("contact")}>Hire Me <ArrowRight/></Button>
              <Button variant="secondary" onClick={()=>nav("work")}>View My Work</Button>
            </div>
          </div>
          <div className="portrait-card reveal">
            <div className="portrait-glow"></div>
            <img src={SITE_CONFIG.profile.image} alt={`${SITE_CONFIG.profile.name} — Video Editor`} />
          </div>
        </div>
      </section>

      <section id="showreel" className="section alt">
        <div className="container">
          <SectionHeading eyebrow="01 / Showreel" title="A Glimpse Into My Editing Style." subtitle="A fast-paced showcase of storytelling, motion graphics, sound design and visual transitions."/>
          <div className="showreel">
            {SITE_CONFIG.showreel.videoUrl ? <video id="showreel-video" controls playsInline poster={SITE_CONFIG.showreel.poster} src={SITE_CONFIG.showreel.videoUrl} onPlay={()=>setShowreelPlaying(true)} onPause={()=>setShowreelPlaying(false)} /> :
              <img src={SITE_CONFIG.showreel.poster} alt="Showreel placeholder" />}
            {!SITE_CONFIG.showreel.videoUrl && <div className="video-placeholder"><Film/><span>30 SEC SHOWREEL</span><small>Add your showreel URL in src/config.ts</small></div>}
            {SITE_CONFIG.showreel.videoUrl && !showreelPlaying && <button className="play-btn" onClick={()=>{const v=document.getElementById("showreel-video") as HTMLVideoElement|null;v?.play()}} aria-label="Play showreel"><Play fill="currentColor"/></button>}
          </div>
          <div className="skill-row">{["Storytelling","Motion Graphics","Sound Design","Color Grading","Dynamic Editing"].map(x=><span key={x}>{x}</span>)}</div>
          <div className="after-proof"><div><span className="eyebrow">MORE THAN JUST CUTTING CLIPS</span><p>I focus on pacing, storytelling and sound to turn raw footage into engaging videos.</p></div><Button variant="secondary" onClick={()=>nav("contact")}>Like What You See? <ArrowRight/></Button></div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container"><SectionHeading eyebrow="02 / Services" title="What I Can Do For You." subtitle="From raw footage to a polished video — I handle the editing that brings your story to life."/>
          <div className="services-grid">{services.map(s=><article className="service-card" key={s.id}><div className="service-icon">{s.icon}</div><span className="num">{s.id}</span><h3>{s.title}</h3><p>{s.desc}</p><ArrowRight className="card-arrow"/></article>)}</div>
        </div>
      </section>

      <section id="process" className="section alt">
        <div className="container"><SectionHeading eyebrow="03 / Process" title="A Simple Process. A Better Final Video." subtitle="From your first brief to the final export, I keep the editing process simple, clear and focused on your vision."/>
          <div className="process">
            {[
              ["01","Discover","You share your footage, goals, references and vision."],
              ["02","Plan","I organize the footage and build an editing direction around your story, audience and goals."],
              ["03","Edit","I turn the raw footage into a polished edit with strong pacing, visuals, sound and storytelling."],
              ["04","Review","You review the first cut and share your feedback. I refine the edit based on your direction."],
              ["05","Deliver","Once everything is approved, I export and deliver your final video, ready to publish."]
            ].map(([n,t,d])=><article key={n} className="process-step"><div className="process-dot">{n}</div><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="container">
          <div className="work-top"><SectionHeading eyebrow="04 / Selected Work" title="Work Worth Watching." subtitle="A selection of edits crafted to tell stories, hold attention and make every frame count."/>
          <div className="filters">{["ALL","YOUTUBE","SHORTS","DOCUMENTARY"].map(c=><button key={c} className={filter===c?"active":""} onClick={()=>setFilter(c)}>{c}</button>)}</div></div>
          <div className="portfolio-grid">{filtered.map(p=><article className="project" key={p.id} onClick={()=>p.videoUrl&&setModal({url:p.videoUrl,title:p.title})}>
            <div className="project-media"><img src={p.thumbnail} alt={`${p.title} thumbnail`}/><span className="project-tag">{p.category}</span>{p.videoUrl?<div className="project-play"><Play fill="white"/></div>:<div className="project-no-video">VIDEO COMING SOON</div>}</div>
            <span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.skills.map(s=><span key={s}>{s}</span>)}</div>
          </article>)}</div>
          <p className="portfolio-note">Replace the sample placeholders with your real projects before publishing.</p>
        </div>
      </section>

      <section className="section alt why">
        <div className="container why-grid">
          <div><SectionHeading eyebrow="05 / Why Me" title="More Than Just Cutting Clips."/><p className="statement">I don't just edit videos. <strong>I help turn your footage into a story worth watching.</strong></p></div>
          <div className="benefits">{[
            ["Story-First Editing","I focus on structure, pacing and storytelling so every moment serves a purpose."],
            ["Attention to Detail","Clean cuts, balanced audio, consistent colors and polished motion graphics."],
            ["Clear Communication","Clear communication, organized feedback and regular project updates."],
            ["Reliable Delivery","I respect the agreed timeline and keep the project moving toward final delivery."]
          ].map(([t,d])=><div className="benefit" key={t}><CheckCircle2/><div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container about-grid">
          <img className="about-image" src={SITE_CONFIG.profile.image} alt={`${SITE_CONFIG.profile.name} portrait`}/>
          <div><SectionHeading eyebrow="06 / About" title="The Editor Behind the Edit."/>
            <p className="about-copy">{SITE_CONFIG.profile.bio}</p>
            <div className="about-meta"><span><Clapperboard/> {SITE_CONFIG.profile.role}</span><span><Clock3/> {SITE_CONFIG.profile.location}</span></div>
            <Button variant="secondary" onClick={()=>scrollToId("contact")}>Let's Work Together <ArrowRight/></Button>
          </div>
        </div>
      </section>

      <section id="faq" className="section alt">
        <div className="container faq-wrap"><SectionHeading eyebrow="07 / FAQ" title="Common Questions."/>
          <div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}<ChevronDown/></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="contact-glow"></div><div className="container contact-inner">
          <SectionHeading eyebrow="08 / Get in Touch" title="Let's Create Something Worth Watching." subtitle="Have a project in mind? Tell me what you're working on and I'll get back to you."/>
          {submitted ? <div className="success"><CheckCircle2/><h3>Inquiry ready.</h3><p>Your form has been validated. Connect <code>contactEndpoint</code> in <code>src/config.ts</code> to send it to a real backend.</p><Button onClick={()=>setSubmitted(false)}>Send Another Inquiry</Button></div> :
          <form className="contact-form" onSubmit={submit}>
            <div className="form-grid"><label>Name *<input name="name" required placeholder="Your name"/></label><label>Email *<input name="email" type="email" required placeholder="you@example.com"/></label></div>
            <div className="form-grid"><label>Project Type *<select name="projectType" required defaultValue=""><option value="" disabled>Select project type</option><option>YouTube Video</option><option>Shorts / Reels</option><option>Documentary</option><option>Motion Graphics</option><option>Brand Video</option><option>Other</option></select></label><label>Platform<input name="platform" placeholder="YouTube, Instagram, etc."/></label></div>
            <div className="form-grid"><label>Video Length<input name="videoLength" placeholder="e.g. 8–10 minutes"/></label><label>Deadline<input name="deadline" placeholder="e.g. 20 Sep"/></label></div>
            <div className="form-grid"><label>Budget Range<input name="budget" placeholder="Optional"/></label><label>Reference Link<input name="reference" placeholder="https://..."/></label></div>
            <label>Project Description *<textarea name="description" required rows={6} placeholder="Tell me about the footage, goal, style and anything important."></textarea></label>
            {error && <p className="form-error">{error}</p>}
            <Button type="submit">{sending?<><span className="spinner"></span> Sending...</>:<>Send Project Inquiry <Send/></>}</Button>
            {!SITE_CONFIG.contactEndpoint && <p className="form-note"><MessageSquare size={15}/> Demo mode: connect a backend endpoint in <code>src/config.ts</code> before publishing.</p>}
          </form>}
          <div className="contact-meta"><span><Mail/> {SITE_CONFIG.profile.email}</span><div>{SITE_CONFIG.socials.youtube&&<a href={SITE_CONFIG.socials.youtube} target="_blank" rel="noreferrer"><Youtube/></a>}{SITE_CONFIG.socials.instagram&&<a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noreferrer"><Instagram/></a>}{SITE_CONFIG.socials.linkedin&&<a href={SITE_CONFIG.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin/></a>}</div></div>
        </div>
      </section>
    </main>

    <footer><div className="container footer-inner"><div><strong>{SITE_CONFIG.profile.name}</strong><p>Video editor focused on storytelling, motion graphics, sound design and polished visual experiences.</p></div><div className="footer-links"><button onClick={()=>nav("work")}>Work</button><button onClick={()=>nav("services")}>Services</button><button onClick={()=>nav("process")}>Process</button><button onClick={()=>nav("about")}>About</button><button onClick={()=>nav("contact")}>Hire Me</button></div><small>© {new Date().getFullYear()} {SITE_CONFIG.profile.name}. All rights reserved.</small></div></footer>

    {modal&&<VideoModal url={modal.url} title={modal.title} onClose={()=>setModal(null)}/>}
  </div>;
}

createRoot(document.getElementById("root")!).render(<App/>);
