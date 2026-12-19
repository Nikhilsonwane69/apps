import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Play,
  X,
  ChevronsLeft,
ChevronsRight,
} from 'lucide-react';

const EMAIL = 'nikkisarete@gmail.com';
const PHONE_DISPLAY = '7757945770';
const LINKEDIN_URL = 'https://www.linkedin.com/in/nikhil-sonwane';

const PROJECTS = [
  { id: 'run', title: 'RUN!', category: '2D Animation', image: '/animator/run.jpg' },
  { id: 'daydreams', title: 'DAYDREAMS', category: 'Motion Graphics', image: '/animator/daydreams.jpg' },
  { id: 'lost-signal', title: 'LOST SIGNAL', category: 'Animated Short', image: '/animator/lost-signal.jpg' },
  { id: 'groovy-tunes', title: 'GROOVY TUNES', category: 'Music Video', image: '/animator/groovy-tunes.jpg' },
];

const ROLES = [
  'Website DEV',
  'Embedded',
  'Data Analyst',
  'UI & UX.',
  'Software Development',
  'VLSI',
  'Video Editer',
];

const SKILLS = [
  { name: 'Java', color: '#f97316', image: '/animator/skill-java.svg' },
  { name: 'Python', color: '#38bdf8', image: '/animator/skill-python.svg' },
  { name: 'C', color: '#94a3b8', image: '/animator/skill-c.svg' },
  { name: 'C++', color: '#60a5fa', image: '/animator/skill-cplusplus.svg' },
  { name: 'Photoshop', color: '#38bdf8', image: '/animator/skill-photoshop.svg' },
  { name: 'Premiere Pro', color: '#a78bfa', image: '/animator/skill-premiere-pro.svg' },
];
const SERVICES = [
  {
    name: 'Website Development',
    image: '/animator/services/websitedev.webp',
    description: 'I create responsive websites with thoughtful design and useful features.',
  },
  {
    name: 'App Development',
    image: '/animator/services/appdev.webp',
    description: 'I build app experiences for different needs and platforms.',
  },
  {
    name: 'Embedded Systems',
    image: '/animator/services/embedded.webp',
    description: 'I explore the connection between electronics, hardware, and software.',
  },
  {
    name: 'Data Analytics',
    image: '/animator/services/dataanalyst.webp',
    description: 'I work with data to find patterns, understand results, and share insights.',
  },
  {
    name: 'UI & UX',
    image: '/animator/services/uiux.webp',
    description: 'I design clear, useful interfaces with the people using them in mind.',
  },
  {
    name: 'Software Development',
    image: '/animator/services/softwaredev.webp',
    description: 'I develop software solutions and enjoy turning ideas into working projects.',
  },
  {
    name: 'VLSI',
    image: '/animator/services/vlsi.webp',
    description: 'I am interested in VLSI and digital chip design.',
  },
  {
    name: 'Video Editing',
    image: '/animator/services/videoeditor.webp',
    description: 'I edit video to shape footage into clear, engaging stories.',
  },
];

const ABOUT_PARAGRAPHS = [
  "Hey, I'm Nikhil Sonwane.",
  'Part developer, part tech enthusiast, and always a curious mind. I love exploring how things work, experimenting with new technologies, and bringing ideas to life through code.',
  'From crafting websites and exploring AI to diving into electronics and software, I enjoy connecting different worlds of technology.',
  "I don't believe in limiting myself to one field. There's always something new to learn, something interesting to build, and another challenge waiting to be solved.",
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Blog', action: 'blog' },
  { id: 'contact', label: 'Contact' },
];

function CursorSelector() {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 35, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 500, damping: 35, mass: 0.2 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return undefined;

    const onMove = (event) => {
      x.set(event.clientX - 13);
      y.set(event.clientY - 13);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [reducedMotion, x, y]);

  if (reducedMotion) return null;
  return (
    <motion.div
      className="cursor-selector"
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      initial={false}
      animate={{ width: 26, height: 26, borderRadius: 999, opacity: visible ? 0.75 : 0 }}
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
    />
  );
}

function Header({ activeSection, menuOpen, onMenu, onOpen }) {
  const { scrollYProgress } = useScroll();
  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <header className="site-header">
        <div className="header-inner">
          <a className="site-brand" href="#home">NIKHIL SONWANE<span>.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id || (item.id === 'projects' && activeSection === 'showreel');
              if (item.action) return <button key={item.id} type="button" className={active ? 'active' : ''} onClick={() => onOpen(item.action)}>{item.label}</button>;
              return <a key={item.id} href={`#${item.id}`} className={active ? 'active' : ''} aria-current={active ? 'location' : undefined}>{item.label}</a>;
            })}
          </nav>
          <button className="menu-button" type="button" onClick={onMenu} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.2 }}>
            <div className="mobile-menu-heading">EXPLORE THE PORTFOLIO</div>
            <nav aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => item.action ? (
                <button key={item.id} type="button" onClick={() => { onOpen(item.action); onMenu(); }}><span>{item.label}</span><ArrowRight size={16} /></button>
              ) : (
                <a key={item.id} href={`#${item.id}`} onClick={onMenu}><span>{item.label}</span><ArrowRight size={16} /></a>
              ))}
            </nav>
            <a className="button button-lime" href={`mailto:${EMAIL}`} onClick={onMenu}><Mail size={16} /> Let’s make something dope</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ScrollReveal({ children, side = 'left', delay = 0, className = '' }) {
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
    ? { opacity: 0, y: 70, x: side === 'left' ? -28 : 28, scale: 0.97 }
    : { opacity: 0, y: -70, x: side === 'left' ? 28 : -28, scale: 0.97 };

  return (
    <motion.div ref={ref} className={className} initial={false} animate={reducedMotion || inView
      ? { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } }
      : { ...hidden, transition: { duration: 0.35, ease: 'easeIn' } }}>
      {children}
    </motion.div>
  );
}

function RoleCarousel() {
  const carouselRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    let activeFrame = 0;
    let pageFrame = 0;
    const updateActiveRole = () => {
      const items = Array.from(carousel.querySelectorAll('.role-carousel-item'));
      if (!items.length) return;
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (maxScroll > 0 && carousel.scrollLeft >= maxScroll - 2) {
        setActiveRole(items.length - 1);
        return;
      }
      const position = carousel.scrollLeft + 12;
      let closest = 0;
      let distance = Infinity;
      items.forEach((item, index) => {
        const nextDistance = Math.abs(item.offsetLeft - position);
        if (nextDistance < distance) {
          closest = index;
          distance = nextDistance;
        }
      });
      setActiveRole(closest);
    };
    const onCarouselScroll = () => {
      if (activeFrame) return;
      activeFrame = requestAnimationFrame(() => {
        activeFrame = 0;
        updateActiveRole();
      });
    };
    carousel.addEventListener('scroll', onCarouselScroll, { passive: true });

    // Non-touch pages use vertical scrolling to move through the roles.
    // Touch and reduced-motion users can scroll the snap carousel directly.
    const canDriveWithPage = !reducedMotion && !window.matchMedia('(pointer: coarse)').matches;
    const syncWithPage = () => {
      if (!canDriveWithPage || pageFrame) return;
      pageFrame = requestAnimationFrame(() => {
        pageFrame = 0;
        const hero = document.getElementById('home');
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        if (!hero || maxScroll <= 0) return;
        const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(hero.offsetHeight * 0.7, 1)));
        carousel.scrollLeft = progress * maxScroll;
      });
    };

    if (canDriveWithPage) {
      window.addEventListener('scroll', syncWithPage, { passive: true });
      window.addEventListener('resize', syncWithPage);
      syncWithPage();
    }
    updateActiveRole();

    return () => {
      carousel.removeEventListener('scroll', onCarouselScroll);
      window.removeEventListener('scroll', syncWithPage);
      window.removeEventListener('resize', syncWithPage);
      cancelAnimationFrame(activeFrame);
      cancelAnimationFrame(pageFrame);
    };
  }, [reducedMotion]);

  return (
    <div className="role-carousel-wrap">
      <div className="role-carousel" ref={carouselRef} role="region" aria-label="Explore Nikhil’s roles" tabIndex={0}>
        <div className="role-carousel-track" role="list">
          {ROLES.map((role, index) => (
            <div className={`role-carousel-item ${activeRole === index ? 'active' : ''}`} key={role} role="listitem">
              <span className="role-carousel-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span>{role}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="role-carousel-footer" aria-hidden="true">
        <span>SCROLL TO EXPLORE</span>
        <span>{String(activeRole + 1).padStart(2, '0')} / {String(ROLES.length).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

function Hero({ onOpen }) {
  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 35]);

  return (
    <section id="home" className="hero-section site-section" ref={heroRef}>
      <div className="hero-blob hero-blob-purple" aria-hidden="true" />
      <div className="hero-blob hero-blob-blue" aria-hidden="true" />
      <div className="hero-blob hero-blob-orange" aria-hidden="true" />
      <motion.div className="hero-copy" style={{ y: reducedMotion ? 0 : copyY }}>
        <motion.p className="hero-hello" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>Hey, <span>I’m</span></motion.p>
        <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>NIKHIL</motion.h1>
        <div className="hero-underline" aria-hidden="true" />
        {/*<RoleCarousel />*/}
        <div className="hero-actions">
          <button className="button button-lime" type="button" onClick={() => onOpen('showreel')}><Play size={17} fill="currentColor" /> Watch Showreel</button>
          <a className="button button-outline" href="#projects">View Projects <ArrowRight size={17} /></a>
        </div>
      </motion.div>
      <motion.div className="hero-art" style={{ y: reducedMotion ? 0 : portraitY }}>
        <button className="speech-bubble" type="button" onClick={() => onOpen('contact')}>I Am More Than My Resume.</button>
        <button className="hero-portrait-button" type="button" onClick={() => onOpen('about')} aria-label="Know more about Nikhil">
          <img src="/animator/nikhil-portrait.png" alt="Nikhil Sonwane waving in his purple NIKK hoodie" />
        </button>
        <span className="hero-doodle doodle-one" aria-hidden="true" />
        <span className="hero-doodle doodle-two" aria-hidden="true" />
      </motion.div>
    </section>
  );
}

function ServicesSection({ onOpen }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const nextIndex = Math.min(
      SERVICES.length - 1,
      Math.floor(progress * SERVICES.length)
    );
    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
  });

  const service = SERVICES[activeIndex];
const goToService = (index) => {
  const section = sectionRef.current;
  if (!section || index < 0 || index >= SERVICES.length) return;

  const maxScroll = section.offsetHeight - window.innerHeight;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;
  const progress = (index + 0.5) / SERVICES.length;

  window.scrollTo({
    top: sectionTop + maxScroll * progress,
    behavior: 'smooth',
  });
};
  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section"
      style={{ height: `${100 + SERVICES.length * 31.25}svh` }}
    >
      <div className="services-sticky">
        <span className="section-kicker">WHAT I DO</span>
        <h2 className="services-heading">Explore My Fields</h2>

        <div className="services-showcase">
         <div className="service-visual">
  <button
    className="service-nav"
    type="button"
    onClick={() => goToService(activeIndex - 1)}
    disabled={activeIndex === 0}
    aria-label="Previous service"
  >
    <ChevronsLeft size={24} />
  </button>

  <button
    className="service-circle"
    type="button"
    onClick={() => onOpen('service', service)}
    aria-label={`Learn more about ${service.name}`}
  >
    <AnimatePresence mode="wait" initial={false}>
      <motion.img
        key={service.image}
        src={service.image}
        alt={service.name}
        loading="lazy"
        decoding="async"
        initial={{ opacity: 0, x: 80, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -80, scale: 0.94 }}
        transition={{ duration: 0.28 }}
      />
    </AnimatePresence>
  </button>

  <button
    className="service-nav"
    type="button"
    onClick={() => goToService(activeIndex + 1)}
    disabled={activeIndex === SERVICES.length - 1}
    aria-label="Next service"
  >
    <ChevronsRight size={24} />
  </button>
</div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="service-details"
              key={service.name}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.22 }}
            >
              <span className="service-number">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(SERVICES.length).padStart(2, '0')}
              </span>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <button
                className="text-button"
                type="button"
                onClick={() => onOpen('service', service)}
              >
                Explore this field <ArrowRight size={17} />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="service-progress" aria-hidden="true">
          {SERVICES.map((item, index) => (
            <span
              key={item.name}
              className={index === activeIndex ? 'active' : ''}
            />
          ))}
        </div>
        <p className="services-scroll-hint">SCROLL TO EXPLORE</p>
      </div>
    </section>
  );
}

function ShowreelSection({ onOpen }) {
  return (
    <section id="showreel" className="site-section showreel-section">
      <ScrollReveal>
        <div className="showreel-card">
          <div className="showreel-copy">
            <span className="section-kicker">SHOWREEL</span>
            <h2>Showreel</h2>
            <p>A quick glimpse of my work and my love for bringing stories to life.</p>
            <button className="text-button" type="button" onClick={() => onOpen('showreel')}>Watch Now <ArrowRight size={17} /></button>
          </div>
          <button className="showreel-media" type="button" onClick={() => onOpen('showreel')} aria-label="Play showreel preview">
            <img src="/animator/showreel-preview.jpg" alt="Colorful animated city showreel artwork" />
            <span className="play-button" aria-hidden="true"><Play size={25} fill="currentColor" /></span>
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}

function ProjectsSection({ onOpen }) {
  return (
    <section id="projects" className="site-section projects-section">
      <ScrollReveal className="section-title-row">
        <div><span className="section-kicker">FEATURED PROJECTS</span><h2>Featured Projects</h2></div>
        <button className="text-button" type="button" onClick={() => onOpen('gallery')}>View All Projects <ArrowRight size={17} /></button>
      </ScrollReveal>
      <div className="project-grid">
        {PROJECTS.map((project, index) => (
          <ScrollReveal key={project.id} side={index % 2 ? 'right' : 'left'} delay={index * 0.06}>
            <button className="project-card" type="button" onClick={() => onOpen('project', project)}>
              <img src={project.image} alt={`${project.title} — ${project.category}`} />
              <span className="project-card-info"><span><strong>{project.title}</strong><small>{project.category}</small></span><ArrowRight size={19} /></span>
            </button>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

function SkillsSection({ onOpen }) {
  return (
    <section id="skills" className="site-section skills-section">
      <ScrollReveal className="section-title-row">
        <div><span className="section-kicker">SKILLS</span><h2>Skills</h2><p>Tools &amp; Technologies I Work With</p></div>
      </ScrollReveal>
      <div className="skills-grid">
        {SKILLS.map((skill, index) => (
          <ScrollReveal key={skill.name} side={index % 2 ? 'right' : 'left'} delay={index * 0.05}>
            <button className="skill-card" type="button" onClick={() => onOpen('skill', skill)} style={{ '--skill-color': skill.color }}>
              <img src={skill.image} alt="" />
              <span>{skill.name}</span>
            </button>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

function AboutSection({ onOpen }) {
  return (
    <section id="about" className="site-section about-section">
      <ScrollReveal>
        <div className="about-card">
          <button className="about-visual" type="button" onClick={() => onOpen('about')} aria-label="Know more about Nikhil">
            <span className="about-words"><span>FOCUS</span><span>DISCIPLINE</span><span>CONSISTENCY</span></span>
            <img src="/animator/nikhil-peace.png" alt="Nikhil Sonwane making a peace sign in his purple NIKK hoodie" />
          </button>
          <div className="about-copy">
            <span className="section-kicker">ABOUT NIKHIL</span>
            <h2>WHO'S BEHIND THE SCREEN?</h2>
            <div className="about-biography">
              {ABOUT_PARAGRAPHS.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p className="about-punchline"><strong>Still exploring. Always building. Never done learning.</strong></p>
            </div>
            <div className="about-tags"><span>Focus</span><span>Discipline</span><span>Consistency</span></div>
            <button className="text-button" type="button" onClick={() => onOpen('about')}>Know More About Nikhil <ArrowRight size={17} /></button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function ContactSection({ onOpen }) {
  return (
    <footer id="contact" className="site-section contact-section">
      <ScrollReveal>
        <div className="contact-card">
          <div className="contact-heading"><span>LET’S MAKE</span><h2>SOMETHING <em>DOPE!</em></h2></div>
          <div className="contact-links">
            <a className="contact-link" href={`mailto:${EMAIL}`}><Mail size={20} /><span>{EMAIL}</span><ArrowRight size={17} /></a>
            <a className="contact-link" href={`tel:+91${PHONE_DISPLAY}`}><Phone size={20} /><span>{PHONE_DISPLAY}</span><ArrowRight size={17} /></a>
            <a className="contact-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer"><Linkedin size={20} /><span>www.linkedin.com/in/nikhil-sonwane</span><ExternalLink size={17} /></a>
            <button className="contact-link contact-location" type="button" onClick={() => onOpen('contact')}><MapPin size={20} /><span>India</span><ArrowRight size={17} /></button>
          </div>
          <button className="contact-mascot-button" type="button" onClick={() => onOpen('contact')} aria-label="Open Nikhil’s contact details"><img className="contact-mascot" src="/animator/mascot.png" alt="Nikhil’s blue portfolio mascot" /></button>
        </div>
      </ScrollReveal>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Nikhil Sonwane</span><a href="#home">Back to top <ArrowUp size={15} /></a></div>
    </footer>
  );
}

function ModalContent({ modal, onSelect }) {
  if (!modal) return null;
  if (modal.type === 'project') {
    const project = modal.data;
    return <><span className="modal-eyebrow">FEATURED PROJECT</span><img className="modal-project-image" src={project.image} alt={project.title} /><span className="modal-category">{project.category}</span><h2>{project.title}</h2><a className="button button-lime" href={`mailto:${EMAIL}?subject=${encodeURIComponent(project.title)} project`}>Discuss this project <ArrowRight size={16} /></a></>;
  }
  if (modal.type === 'gallery') return <><span className="modal-eyebrow">THE PROJECT REEL</span><h2>Featured Projects</h2><p>Pick a project to take a closer look.</p><div className="project-gallery">{PROJECTS.map((project) => <button key={project.id} type="button" onClick={() => onSelect(project)}><img src={project.image} alt="" /><span><strong>{project.title}</strong><small>{project.category}</small></span><ArrowRight size={17} /></button>)}</div></>;
 if (modal.type === 'service') {
  const service = modal.data;

  return (
    <>
      <span className="modal-eyebrow">WHAT I DO</span>
      <img
        className="modal-project-image"
        src={service.image}
        alt={service.name}
      />
      <h2>{service.name}</h2>
      <p>{service.description}</p>
      <a
        className="button button-lime"
        href={`mailto:${EMAIL}?subject=${encodeURIComponent(service.name)}`}
      >
        Ask me about this <ArrowRight size={16} />
      </a>
    </>
  );
}
  if (modal.type === 'skill') {
    const skill = modal.data;
    return <><span className="modal-eyebrow">SKILLS</span><img className="skill-modal-image" src={skill.image} alt={`${skill.name} logo`} /><h2>{skill.name}</h2><p>Tools &amp; Technologies I Work With</p><a className="button button-lime" href={`mailto:${EMAIL}?subject=${encodeURIComponent(skill.name)}`}>Let’s create together <ArrowRight size={16} /></a></>;
  }
  if (modal.type === 'showreel') return <><span className="modal-eyebrow"><Play size={14} /> SHOWREEL</span><img className="modal-showreel-image" src="/animator/showreel-preview.jpg" alt="Nikhil’s showreel city animation preview" /><h2>Showreel</h2><p>A quick glimpse of my work and my love for bringing stories to life.</p><a className="button button-lime" href={`mailto:${EMAIL}?subject=Showreel%20request`}>Request the full showreel <ArrowRight size={16} /></a></>;
  if (modal.type === 'about') return <><span className="modal-eyebrow">ABOUT NIKHIL</span><img className="modal-about-image" src="/animator/nikhil-peace.png" alt="Nikhil Sonwane making a peace sign in his purple NIKK hoodie" /><h2>WHO'S BEHIND THE SCREEN?</h2><div className="modal-biography">{ABOUT_PARAGRAPHS.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p><strong>Still exploring. Always building. Never done learning.</strong></p></div><div className="modal-tags"><span>Focus</span><span>Discipline</span><span>Consistency</span></div><a className="button button-lime" href={`mailto:${EMAIL}`}>Let’s talk <Mail size={16} /></a></>;
  if (modal.type === 'blog') return <><span className="modal-eyebrow"><BookOpen size={14} /> BLOG</span><h2>Blog</h2><p>Nikhil Sonwane — part developer, part tech enthusiast, and always a curious mind.</p><a className="button button-lime" href={`mailto:${EMAIL}`}>Let’s talk <Mail size={16} /></a></>;
  return <><span className="modal-eyebrow">SAY HELLO</span><h2>Let’s make something <em>dope!</em></h2><div className="modal-contact-list"><a href={`mailto:${EMAIL}`}><Mail size={19} /><span>{EMAIL}</span><ArrowRight size={16} /></a><a href={`tel:+91${PHONE_DISPLAY}`}><Phone size={19} /><span>{PHONE_DISPLAY}</span><ArrowRight size={16} /></a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><Linkedin size={19} /><span>www.linkedin.com/in/nikhil-sonwane</span><ExternalLink size={16} /></a><div><MapPin size={19} /><span>India</span></div></div></>;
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
          <motion.div className="portfolio-modal" role="dialog" aria-modal="true" aria-label="Portfolio details" initial={{ opacity: 0, y: 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ duration: 0.25 }} onClick={(event) => event.stopPropagation()}>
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    const sections = document.querySelectorAll('.site-section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const openModal = useCallback((type, data = null) => setModal({ type, data }), []);
  const closeModal = useCallback(() => setModal(null), []);
  const openProject = useCallback((project) => setModal({ type: 'project', data: project }), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  return (
    <>
      <CursorSelector />
      <Header activeSection={activeSection} menuOpen={menuOpen} onMenu={toggleMenu} onOpen={openModal} />
      <main>
        <Hero onOpen={openModal} />
        <ServicesSection onOpen={openModal} />
        <ShowreelSection onOpen={openModal} />
        <ProjectsSection onOpen={openModal} />
        <SkillsSection onOpen={openModal} />
        <AboutSection onOpen={openModal} />
        <ContactSection onOpen={openModal} />
      </main>
      <Modal modal={modal} onClose={closeModal} onSelect={openProject} />
    </>
  );
}
