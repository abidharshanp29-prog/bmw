import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);
const FRAME_COUNT = 480;
const framePath = (n) => `./frames/part-${String(Math.ceil(n / 90)).padStart(2, '0')}/frame_${String(n).padStart(4, '0')}.webp`;

function useReveal() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => gsap.fromTo(el,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }
      ));
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count);
        const value = { n: 0 };
        gsap.to(value, { n: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onUpdate: () => { el.textContent = `${Math.round(value.n)}${el.dataset.suffix || ''}`; } });
      });
    });
    return () => ctx.revert();
  }, []);
}

function Hero() {
  const section = useRef(null), canvas = useRef(null), progress = useRef(null), title = useRef(null);
  useEffect(() => {
    const el = canvas.current, ctx = el.getContext('2d', { alpha: false });
    const images = Array.from({ length: FRAME_COUNT }, () => new Image());
    let ready = 0, frame = 0, raf = 0;
    const paint = () => {
      raf = 0;
      const img = images[frame]; if (!img?.complete || !img.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const w = el.clientWidth, h = el.clientHeight;
      if (el.width !== Math.round(w*dpr) || el.height !== Math.round(h*dpr)) { el.width = Math.round(w*dpr); el.height = Math.round(h*dpr); }
      ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle = '#080c12'; ctx.fillRect(0,0,w,h);
      const scale = Math.min(w/img.naturalWidth, h/img.naturalHeight);
      const dw = img.naturalWidth*scale, dh = img.naturalHeight*scale;
      ctx.drawImage(img, (w-dw)/2, (h-dh)/2, dw, dh);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };
    images.forEach((img, i) => { img.onload = () => { ready++; if (i === 0 || frame === i) schedule(); }; img.src = framePath(i+1); });
    const resize = () => schedule(); window.addEventListener('resize', resize);
    const tween = { n: 0 };
    const st = gsap.to(tween, { n: FRAME_COUNT-1, ease: 'none', onUpdate: () => { frame = Math.round(tween.n); schedule(); if (progress.current) progress.current.style.transform = `scaleX(${tween.n/(FRAME_COUNT-1)})`; }, scrollTrigger: { trigger: section.current, start: 'top top', end: '+=230%', pin: true, scrub: 0.35, anticipatePin: 1, invalidateOnRefresh: true } });
    gsap.fromTo(title.current, { y: 0, opacity: 1 }, { y: -70, opacity: 0, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top top', end: '+=65%', scrub: true } });
    schedule();
    return () => { st.scrollTrigger?.kill(); st.kill(); window.removeEventListener('resize', resize); cancelAnimationFrame(raf); images.forEach(i => { i.onload = null; i.src = ''; }); };
  }, []);
  return <section className="hero" ref={section} id="home">
    <canvas ref={canvas} className="hero-canvas" aria-label="BMW cinematic frame-by-frame animation" />
    <div className="hero-vignette" />
    <div className="hero-copy" ref={title}>
      <div className="eyebrow"><i /> ENGINEERED FOR THE FEELING</div>
      <h1>THE ULTIMATE<br/><span>DRIVING MACHINE.</span></h1>
      <p>Precision in every line. Power in every moment.</p>
      <a className="round-link" href="#models" aria-label="Explore BMW models">↓</a>
    </div>
    <div className="hero-bottom"><span>BMW</span><span>SCROLL TO EXPERIENCE</span><span>01 / 04</span></div>
    <div className="scroll-progress"><span ref={progress}/></div>
  </section>;
}

function Header() { return <header className="nav"><a className="brand" href="#home" aria-label="BMW home"><span className="roundel"><b>BMW</b><i/></span><span>BMW</span></a><nav><a href="#models">MODELS</a><a href="#performance">PERFORMANCE</a><a href="#craft">CRAFT</a><a href="#experience">EXPERIENCE</a></nav><a className="nav-cta" href="#models">DISCOVER BMW <span>↗</span></a><button className="menu" aria-label="Open navigation">☰</button></header> }
function SectionHead({tag,title,light=false}) { return <div className={`section-head ${light?'light':''}`} data-reveal><div className="eyebrow"><i/>{tag}</div><h2>{title}</h2></div> }
const models = [
  {name:'BMW M', type:'THE ART OF ADRENALINE', n:90, desc:'Born on the circuit. Made for the road.', chip:'PURE PERFORMANCE'},
  {name:'BMW i', type:'ELECTRIC BY NATURE', n:240, desc:'A new kind of energy. Instantly unmistakable.', chip:'ALL-ELECTRIC'},
  {name:'BMW X', type:'OWN EVERY HORIZON', n:390, desc:'Versatility with the unmistakable spirit of BMW.', chip:'SPORTS ACTIVITY'}
];
function Models(){ return <section className="models section-pad" id="models"><div className="wrap"><SectionHead tag="FIND YOUR BMW" title={<>Made for the way<br/>you move.</>}/><div className="model-grid">{models.map((m,i)=><a className="model-card" href="#experience" key={m.name} data-reveal><div className="model-photo"><img src={framePath(m.n)} loading="lazy" alt={`${m.name} cinematic automotive detail`}/><div className="model-photo-shade"/><span className="model-number">0{i+1}</span><span className="model-arrow">↗</span></div><div className="model-info"><span className="micro">{m.type}</span><h3>{m.name}</h3><p>{m.desc}</p><div className="model-foot"><span>{m.chip}</span><span className="line-arrow">EXPLORE <b>→</b></span></div></div></a>)}</div><div className="all-models"><span>Find the BMW that moves you.</span><a className="button button-outline" href="#performance">EXPLORE ALL MODELS <b>↗</b></a></div></div></section> }
function Performance(){return <section className="performance section-pad" id="performance"><div className="perf-glow"/><div className="wrap perf-wrap"><SectionHead tag="BUILT AROUND THE DRIVER" title={<>The road is<br/>only the beginning.</>} light/><div className="perf-body" data-reveal><p className="perf-lead">Every BMW begins with one idea: the connection between car and driver should feel instinctive. Everything else follows.</p><div className="spec-grid"><div><span className="spec-icon">M</span><strong>01</strong><b>POWER, PRECISELY</b><p>Responsive engineering turns every input into pure intent.</p></div><div><span className="spec-icon">◉</span><strong>02</strong><b>CONTROL, REFINED</b><p>Balanced dynamics keep you connected to every curve.</p></div><div><span className="spec-icon">↗</span><strong>03</strong><b>MADE TO MOVE</b><p>Performance that feels as good as it looks.</p></div></div></div><div className="perf-stats" data-reveal><div><strong data-count="100" data-suffix="%">0%</strong><span>DRIVER FOCUSED</span></div><div><strong data-count="360" data-suffix="°">0°</strong><span>DESIGNED AROUND YOU</span></div><div><strong>M</strong><span>BUILT TO THRILL</span></div></div></div></section>}
function Craft(){return <section className="craft" id="craft"><div className="craft-image"><img src={framePath(300)} loading="lazy" alt="Sculpted BMW exterior in dramatic light"/></div><div className="craft-copy" data-reveal><div className="eyebrow"><i/>FORM MEETS FUNCTION</div><h2>Every detail<br/>has a <em>purpose.</em></h2><p>A silhouette shaped by movement. A cockpit designed around you. BMW design brings clarity to every surface and intention to every touch.</p><a className="text-link" href="#experience">DISCOVER THE DETAILS <span>→</span></a><span className="craft-mark">DESIGN / 01</span></div></section>}
function Experience(){return <section className="experience" id="experience"><img src={framePath(430)} loading="lazy" alt="BMW on an open road"/><div className="experience-shade"/><div className="experience-copy" data-reveal><div className="eyebrow"><i/>THE BMW EXPERIENCE</div><h2>Not just a drive.<br/><em>A feeling.</em></h2><p>That moment the road opens up. The quiet confidence of being exactly where you belong.</p><a className="button button-white" href="#models">FIND YOUR BMW <b>↗</b></a></div><div className="exp-caption">THE ART OF ARRIVING</div></section>}
function Final(){return <footer className="final"><div className="final-orb"/><div className="final-inner" data-reveal><div className="eyebrow"><i/>YOUR NEXT CHAPTER STARTS HERE</div><h2>MAKE EVERY DRIVE<br/><em>AN EXPERIENCE.</em></h2><a className="button button-blue" href="#models">EXPLORE BMW MODELS <b>↗</b></a></div><div className="footer-row"><a className="brand" href="#home"><span className="roundel"><b>BMW</b><i/></span><span>BMW</span></a><span>THE ULTIMATE DRIVING MACHINE</span><a href="#home">BACK TO TOP ↑</a><small>© BMW — A DRIVING EXPERIENCE</small></div></footer>}
function App(){useReveal();return <><Header/><main><Hero/><Models/><Performance/><Craft/><Experience/><Final/></main></>}

createRoot(document.getElementById('root')).render(<App/>);

