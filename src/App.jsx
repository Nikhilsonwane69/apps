import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  ExternalLink,
  Linkedin,
  Mail,
  Map,
  MapPin,
  Menu,
  Phone,
  Play,
  Sparkles,
  X,
} from 'lucide-react';

const EMAIL = 'nikkisarete@gmail.com';
const PHONE_DISPLAY = '7757945770';
const LINKEDIN_URL = 'https://www.linkedin.com/in/nikhil-sonwane';

const PROJECTS = [
  { id: 'run', title: 'R UN!', category: '2D Animation', image: '/animator/run.jpg' },
  { id: 'daydreams', title: 'DAYDREAMS', category: 'Motion Graphics', image: '/animator/daydreams.jpg' },
  { id: 'lost-signal', title: 'LOST SIGNAL', category: 'Animated Short', image: '/animator/lost-signal.jpg' },
  { id: 'groovy-tunes', title: 'GROOVY TUNES', category: 'Music Video', image: '/animator/groovy-tunes.jpg' },
];

const SKILLS = [
  { name: 'Toon Boom Harmony', short: 'H', category: '2D Animation', color: '#67e8f9', description: '2D animation and hand-drawn storytelling.' },
  { name: 'Adobe After Effects', short: 'Ae', category: 'Motion Graphics', color: '#c084fc', description: 'Motion graphics and visual effects.' },
  { name: 'Adobe Animate', short: 'An', category: 'Animation', color: '#fb7185', description: 'Animation and interactive visuals.' },
  { name: 'Adobe Photoshop', short: 'Ps', category: 'Visual Design', color: '#38bdf8', description: 'Illustration and visual design.' },
  { name: 'Blender', short: 'Bl', category: '3D Exploration', color: '#fb923c', description: '3D exploration and spatial storytelling.' },
  { name: 'Premiere Pro', short: 'Pr', category: 'Video Editing', color: '#a78bfa', description: 'Video editing and sequencing.' },
];

const PANELS = [
  { id: 'home', image: '/animator/hero.jpg', ratio: '2688 / 1512', alt: 'Nikhil Sonwane — 2D Animator, Motion Designer and Video Editor' },
  { id: 'showreel', image: '/animator/showreel.jpg', ratio: '2688 / 570', alt: 'Showreel — a quick glimpse of Nikhil’s work' },
  { id: 'projects', image: '/animator/projects.jpg', ratio: '2688 / 712', alt: 'Featured animation projects: R UN, Daydreams, Lost Signal and Groovy Tunes' },
  { id: 'skills', image: '/animator/skills.jpg', ratio: '2688 / 367', alt: 'Animation and design skills' },
  { id: 'about', image: '/animator/about.jpg', ratio: '2688 / 436', alt: 'About Nikhil Sonwane, 2D Animator and Motion Designer' },
  { id: 'contact', image: '/animator/contact.jpg', ratio: '2688 / 325', alt: 'Let’s make something dope — contact Nikhil Sonwane' },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Blog', action: 'blog' },
  { id: 'contact', label: 'Contact' },
];

function Brand() {
  return <a className="site-brand" href="#home">NIKHIL SONWANE<span>.</span></a>;
}

function Header({ activeSection, visible, menuOpen, onMenu, onOpen }) {
  const { scrollYProgress } = useScroll();
  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <header className={`site-header ${visible ? 'is-visible' : ''}`}>
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id || (item.id === 'projects' && activeSection === 'showreel');
              if (item.action) return <button key={item.id} type="button" className={active ? 'active' : ''} onClick={() => onOpen(item.action)}>{item.label}</button>;
              return <a key={item.id} href={`#${item.id}`} className={active ? 'active' : ''} aria-current={active ? 'location' : undefined}>{item.label}</a>;
            })}
          </nav>
          <div className="header-actions">
            <button className="map-button" type="button" onClick={() => onOpen('map')} aria-label="View the full portfolio map"><Map size={16} /><span>Map</span></button>
            <button className="menu-button" type="button" onClick={onMenu} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.2 }}>
            <div className="mobile-menu-heading"><Sparkles size={16} /> EXPLORE THE PORTFOLIO</div>
            <nav aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => item.action ? (
                <button key={item.id} type="button" onClick={() => { onOpen(item.action); onMenu(); }}><span>{item.label}</span><ArrowRight size={16} /></button>
              ) : (
                <a key={item.id} href={`#${item.id}`} onClick={onMenu}><span>{item.label}</span><ArrowRight size={16} /></a>
              ))}
            </nav>
            <button className="mobile-map-link" type="button" onClick={() => { onOpen('map'); onMenu(); }}><Map size={16} /> View full portfolio map</button>
            <a className="button button-lime" href={`mailto:${EMAIL}`} onClick={onMenu}><Mail size={16} /> Let’s make something dope</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ScrollReveal({ children, side = 'left' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.12, margin: '0px 0px -7% 0px' });
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const previousY = useRef(0);
  const [direction, setDirection] = useState('down');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest < previousY.current ? 'up' : 'down';
    previousY.current = latest;
    setDirection(next);
  });

  const hidden = direction === 'down'
    ? { opacity: 0, y: 90, x: side === 'left' ? -38 : 38, scale: 0.96, rotate: side === 'left' ? -0.7 : 0.7 }
    : { opacity: 0, y: -90, x: side === 'left' ? 38 : -38, scale: 0.96, rotate: side === 'left' ? 0.7 : -0.7 };

  return (
    <motion.div ref={ref} className="canvas-reveal" initial={false} animate={reducedMotion || inView
      ? { opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }
      : { ...hidden, transition: { duration: 0.38, ease: 'easeIn' } }}>
      {children}
    </motion.div>
  );
}

function Hotspot({ className, label, href, onClick, external = false }) {
  const props = { className: `touch-point ${className}`, 'aria-label': label, title: label };
  if (href) return <a {...props} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} />;
  return <button {...props} type="button" onClick={onClick} />;
}

function PanelHotspots({ id, onOpen, onMenu }) {
  if (id === 'home') return (
    <>
      <Hotspot className="hero-brand-point" label="Nikhil Sonwane home" href="#home" />
      <Hotspot className="hero-nav-home" label="Home" href="#home" />
      <Hotspot className="hero-nav-projects" label="Projects" href="#projects" />
      <Hotspot className="hero-nav-about" label="About" href="#about" />
      <Hotspot className="hero-nav-blog" label="Blog" onClick={() => onOpen('blog')} />
      <Hotspot className="hero-nav-contact" label="Contact" href="#contact" />
      <Hotspot className="hero-menu-point" label="Open portfolio menu" onClick={onMenu} />
      <Hotspot className="hero-watch-point" label="Watch showreel" onClick={() => onOpen('showreel')} />
      <Hotspot className="hero-projects-point" label="View projects" href="#projects" />
      <Hotspot className="hero-scroll-point" label="Scroll to the showreel" href="#showreel" />
      <Hotspot className="hero-bubble-point" label="Let’s create something awesome — contact Nikhil" href={`mailto:${EMAIL}`} />
      <Hotspot className="hero-character-point" label="Know more about Nikhil" onClick={() => onOpen('about')} />
    </>
  );
  if (id === 'showreel') return (
    <>
      <Hotspot className="showreel-watch-point" label="Watch Nikhil’s showreel" onClick={() => onOpen('showreel')} />
      <Hotspot className="showreel-play-point" label="Play showreel preview" onClick={() => onOpen('showreel')} />
      <Hotspot className="showreel-copy-point" label="About the showreel" onClick={() => onOpen('showreel')} />
    </>
  );
  if (id === 'projects') return (
    <>
      <Hotspot className="projects-view-all-point" label="View all projects" onClick={() => onOpen('gallery')} />
      {PROJECTS.map((project, index) => <Hotspot key={project.id} className={`project-point project-point-${index + 1}`} label={`View ${project.title} project`} onClick={() => onOpen('project', project)} />)}
    </>
  );
  if (id === 'skills') return SKILLS.map((skill, index) => <Hotspot key={skill.name} className={`skill-point skill-point-${index + 1}`} label={`Explore ${skill.name}`} onClick={() => onOpen('skill', skill)} />);
  if (id === 'about') return (
    <>
      <Hotspot className="about-copy-point" label="Know more about Nikhil" onClick={() => onOpen('about')} />
      <Hotspot className="about-portrait-point" label="About Nikhil’s focus, discipline and consistency" onClick={() => onOpen('about')} />
      <Hotspot className="about-more-point" label="Know more about me" onClick={() => onOpen('about')} />
    </>
  );
  if (id === 'contact') return (
    <>
      <Hotspot className="contact-dope-point" label="Let’s make something dope — send an email" href={`mailto:${EMAIL}`} />
      <Hotspot className="contact-email-point" label="Email Nikhil Sonwane" href={`mailto:${EMAIL}`} />
      <Hotspot className="contact-linkedin-point" label="Visit Nikhil’s LinkedIn" href={LINKEDIN_URL} external />
      <Hotspot className="contact-phone-point" label="Call Nikhil Sonwane" href={`tel:+91${PHONE_DISPLAY}`} />
      <Hotspot className="contact-location-point" label="Contact details and location" onClick={() => onOpen('contact')} />
      <Hotspot className="contact-mascot-point" label="Say hello to Nikhil’s portfolio mascot" onClick={() => onOpen('contact')} />
    </>
  );
  return null;
}

function CanvasPanel({ panel, index, activeSection, onOpen, onMenu }) {
  const panelRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [4, -4]);

  return (
    <section id={panel.id} ref={panelRef} className={`canvas-panel canvas-${panel.id} ${activeSection === panel.id ? 'is-active' : ''}`} aria-label={panel.id === 'home' ? 'Home' : panel.id.charAt(0).toUpperCase() + panel.id.slice(1)}>
      <ScrollReveal side={index % 2 === 0 ? 'left' : 'right'}>
        <div className="canvas-frame" style={{ '--panel-ratio': panel.ratio }}>
          <motion.div className="canvas-artwork" style={{ y: reducedMotion ? 0 : imageY, scale: reducedMotion ? 1 : 1.06 }}>
            <img className="canvas-image" src={panel.image} alt={panel.alt} draggable="false" />
            <div className="canvas-glow" aria-hidden="true" />
            <PanelHotspots id={panel.id} onOpen={onOpen} onMenu={onMenu} />
          </motion.div>
        </div>
      </ScrollReveal>
      <div className="sr-only"><PanelDetails id={panel.id} /></div>
    </section>
  );
}

function PanelDetails({ id }) {
  if (id === 'home') return <><h2>Home</h2><p>Hey, I’m Nikhil. 2D Animator, Motion Designer, Video Editor.</p><p>Watch Showreel</p><p>View Projects</p></>;
  if (id === 'showreel') return <><h2>Showreel</h2><p>A quick glimpse of my work and my lore for bringing stories to life.</p><p>Watch Now</p></>;
  if (id === 'projects') return <><h2>Featured Projects</h2><p>View All Projects</p><ul>{PROJECTS.map((project) => <li key={project.id}>{project.title} — {project.category}</li>)}</ul></>;
  if (id === 'skills') return <><h2>Skills</h2><ul>{SKILLS.map((skill) => <li key={skill.name}>{skill.name}</li>)}</ul></>;
  if (id === 'about') return <><h2>About Me</h2><p>I’m Nikhil Sonwane, a 2D Animator and Motion Designer who loves turning ideas into playful, impactful visuals. I enjoy telling stories that entertain, connect and leave a lasting impression.</p><p>Focus. Discipline. Consistency.</p></>;
  return <><h2>Let’s Make Something Dope!</h2><p>Email: {EMAIL}</p><p>Phone: {PHONE_DISPLAY}</p><p>LinkedIn: www.linkedin.com/in/nikhil-sonwane</p><p>India</p></>;
}

function JourneyRail({ activeSection }) {
  return (
    <nav className="journey-rail" aria-label="Scroll journey">
      {PANELS.map((panel, index) => (
        <a key={panel.id} href={`#${panel.id}`} className={activeSection === panel.id ? 'active' : ''} aria-label={`Go to ${panel.id}`} title={panel.id.charAt(0).toUpperCase() + panel.id.slice(1)}>
          <span>{String(index + 1).padStart(2, '0')}</span><i />{panel.id.charAt(0).toUpperCase() + panel.id.slice(1)}
        </a>
      ))}
    </nav>
  );
}

function ModalContent({ modal, onSelect }) {
  if (!modal) return null;
  if (modal.type === 'project') {
    const project = modal.data;
    return <><span className="modal-eyebrow"><Sparkles size={14} /> FEATURED PROJECT</span><img className="modal-project-image" src={project.image} alt={project.title} /><span className="modal-category">{project.category}</span><h2>{project.title}</h2><p>Part of Nikhil’s featured animation portfolio.</p><a className="button button-lime" href={`mailto:${EMAIL}?subject=${encodeURIComponent(project.title)} project`}>Discuss this project <ArrowRight size={16} /></a></>;
  }
  if (modal.type === 'gallery') return <><span className="modal-eyebrow"><Sparkles size={14} /> THE PROJECT REEL</span><h2>Featured Projects</h2><p>Pick a project to take a closer look.</p><div className="project-gallery">{PROJECTS.map((project) => <button key={project.id} type="button" onClick={() => onSelect(project)}><img src={project.image} alt="" /><span><strong>{project.title}</strong><small>{project.category}</small></span><ArrowRight size={17} /></button>)}</div></>;
  if (modal.type === 'skill') {
    const skill = modal.data;
    return <><span className="modal-eyebrow"><Sparkles size={14} /> SKILL UNLOCKED</span><div className="skill-modal-badge" style={{ '--skill-color': skill.color }}>{skill.short}</div><span className="modal-category">{skill.category}</span><h2>{skill.name}</h2><p>{skill.description}</p><a className="button button-lime" href={`mailto:${EMAIL}?subject=${encodeURIComponent(skill.name)}`}>Let’s create together <ArrowRight size={16} /></a></>;
  }
  if (modal.type === 'showreel') return <><span className="modal-eyebrow"><Play size={14} /> SHOWREEL PREVIEW</span><img className="modal-showreel-image" src="/animator/showreel-preview.jpg" alt="Nikhil’s showreel city animation preview" /><h2>Stories brought to life.</h2><p>A quick glimpse of my work and my lore for bringing stories to life.</p><a className="button button-lime" href={`mailto:${EMAIL}?subject=Showreel%20request`}>Request the full showreel <ArrowRight size={16} /></a></>;
  if (modal.type === 'about') return <><span className="modal-eyebrow"><Sparkles size={14} /> BEHIND THE FRAMES</span><img className="modal-about-image" src="/animator/about-portrait.jpg" alt="Nikhil Sonwane — focus, discipline, consistency" /><h2>About Me</h2><p>I’m Nikhil Sonwane, a 2D Animator and Motion Designer who loves turning ideas into playful, impactful visuals. I enjoy telling stories that entertain, connect and leave a lasting impression.</p><div className="modal-tags"><span>Focus</span><span>Discipline</span><span>Consistency</span></div><a className="button button-lime" href={`mailto:${EMAIL}`}>Let’s talk <Mail size={16} /></a></>;
  if (modal.type === 'blog') return <><span className="modal-eyebrow"><BookOpen size={14} /> FROM THE ANIMATION DESK</span><h2>Blog</h2><p>Process notes, animation experiments, and behind-the-scenes stories from Nikhil’s creative journey.</p><div className="modal-tags"><span>Process</span><span>Experiments</span><span>Behind the scenes</span></div><a className="button button-lime" href={`mailto:${EMAIL}?subject=Blog%20idea`}>Suggest a blog topic <ArrowRight size={16} /></a></>;
  if (modal.type === 'contact') return <><span className="modal-eyebrow"><Sparkles size={14} /> SAY HELLO</span><h2>Let’s make something <em>dope!</em></h2><div className="modal-contact-list"><a href={`mailto:${EMAIL}`}><Mail size={19} /><span>{EMAIL}</span><ArrowRight size={16} /></a><a href={`tel:+91${PHONE_DISPLAY}`}><Phone size={19} /><span>{PHONE_DISPLAY}</span><ArrowRight size={16} /></a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><Linkedin size={19} /><span>www.linkedin.com/in/nikhil-sonwane</span><ExternalLink size={16} /></a><div><MapPin size={19} /><span>India</span></div></div></>;
  return <><span className="modal-eyebrow"><Map size={14} /> THE WHOLE STRUCTURE</span><h2>Full Portfolio Map</h2><p>Your complete animator portfolio, from the first frame to the final contact.</p><div className="full-map-scroll"><img src="/animator/full-map.jpg" alt="Full Nikhil Sonwane animator portfolio structure" /></div></>;
}

function Modal({ modal, onClose, onSelect }) {
  const open = Boolean(modal);
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className={`portfolio-modal modal-${modal.type}`} role="dialog" aria-modal="true" aria-label="Portfolio details" initial={{ opacity: 0, y: 28, scale: 0.96, rotate: -1 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ duration: 0.25 }} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={onClose} aria-label="Close details"><X size={21} /></button>
            <ModalContent modal={modal} onSelect={onSelect} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [headerVisible, setHeaderVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => setHeaderVisible(latest > window.innerHeight * 0.55));

  useEffect(() => {
    setHeaderVisible(window.scrollY > window.innerHeight * 0.55);
    const sections = document.querySelectorAll('.canvas-panel[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openModal = useCallback((type, data = null) => setModal({ type, data }), []);
  const closeModal = useCallback(() => setModal(null), []);
  const openProject = useCallback((project) => setModal({ type: 'project', data: project }), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  return (
    <>
      <Header activeSection={activeSection} visible={headerVisible} menuOpen={menuOpen} onMenu={toggleMenu} onOpen={openModal} />
      <JourneyRail activeSection={activeSection} />
      <main className="animator-main">
        <div className="canvas-stack">
          {PANELS.map((panel, index) => <CanvasPanel key={panel.id} panel={panel} index={index} activeSection={activeSection} onOpen={openModal} onMenu={() => setMenuOpen(true)} />)}
        </div>
      </main>
      <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp size={18} /><span>Top</span></a>
      <div className={`scroll-note ${headerVisible ? 'is-visible' : ''}`} aria-hidden="true"><ArrowDown size={14} /> KEEP EXPLORING</div>
      <Modal modal={modal} onClose={closeModal} onSelect={openProject} />
    </>
  );
}
