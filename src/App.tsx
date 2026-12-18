import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Box, Check, ChevronDown,
  Cloud, Container, Copy, Database, ExternalLink, GitBranch, Globe2, Layers3,
  Link2, Mail, Menu, Network, Radio, Server, ShieldCheck, Terminal, X, Zap,
} from 'lucide-react'
import { descriptions, experiences, skillGroups } from './data'

const InfrastructureScene = lazy(() => import('./InfrastructureScene'))
const navItems = ['Home', 'About', 'Skills', 'Experience', 'Impact', 'Architecture', 'Contact']
const email = 'sherryverma96@gmail.com'
const linkedinUrl = 'https://www.linkedin.com/in/sherry-verma-291269164/'

function SectionHeading({ index, label, title, description }: { index: string; label: string; title: string; description?: string }) {
  return <div className="section-heading">
    <div className="eyebrow"><span>{index} /</span> {label}</div>
    <div className="heading-row"><h2>{title}</h2>{description && <p>{description}</p>}</div>
  </div>
}

function Navigation() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-25% 0px -65% 0px' })
    navItems.forEach((item) => { const section = document.getElementById(item.toLowerCase()); if (section) observer.observe(section) })
    return () => observer.disconnect()
  }, [])
  return <header className="header">
    <a className="brand" href="#home" aria-label="Sherry Verma, home"><span className="brand-icon">&gt;_</span><span>SHERRY<span className="brand-muted">.VERMA</span></span></a>
    <nav className={open ? 'navigation open' : 'navigation'} aria-label="Main navigation">
      {navItems.map((item) => <a key={item} className={active === item.toLowerCase() ? 'active' : ''} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}</a>)}
      <a className="mobile-connect" href={`mailto:${email}`}>Get in touch <ArrowUpRight size={14} /></a>
    </nav>
    <a className="nav-cta" href="#contact">LET'S TALK <ArrowUpRight size={14} /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
  </header>
}

function CloudCoreIllustration() {
  return <svg className="visual-fallback" viewBox="0 0 320 300" aria-hidden="true">
    <defs>
      <linearGradient id="core-face" x2="1" y2="1">
        <stop stopColor="#29694f" /><stop offset=".48" stopColor="#123a2c" /><stop offset="1" stopColor="#0a1c17" />
      </linearGradient>
      <linearGradient id="core-edge" x2="0" y2="1">
        <stop stopColor="#42eea2" /><stop offset="1" stopColor="#154e3a" />
      </linearGradient>
      <radialGradient id="core-halo">
        <stop stopColor="#21d98a" stopOpacity=".25" /><stop offset="1" stopColor="#21d98a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="160" cy="147" rx="130" ry="128" fill="url(#core-halo)" />
    <path d="M33 145l127 57 127-57M63 94l97 43 97-43M160 64v180" fill="none" stroke="#5cba91" strokeOpacity=".22" strokeDasharray="3 6" />
    <path d="M39 215l121-51 121 51-121 52Z" fill="#061810" stroke="#28654b" />
    <path d="M61 210v-11l99 43 99-43v11l-99 43Z" fill="#102b21" stroke="#28654b" />
    <path d="M61 199l99-42 99 42-99 43Z" fill="#102f23" stroke="#387b5d" />
    <path d="M90 199l70-30 70 30-70 30Z" fill="#123d2c" stroke="#3e9a73" />
    <ellipse cx="160" cy="139" rx="122" ry="41" transform="rotate(-19 160 139)" fill="none" stroke="#398063" strokeDasharray="3 5" />
    <g className="core-float">
      <path d="M160 64l57 33v67l-57 33-57-33V97Z" transform="translate(8 9)" fill="url(#core-edge)" stroke="#59d79f" />
      <path d="M160 64l57 33v67l-57 33-57-33V97Z" fill="url(#core-face)" stroke="#8af5bb" />
      <path d="M160 75l48 28v55l-48 28-48-28v-55Z" fill="none" stroke="#53aa83" />
      <Cloud x={131} y={100} width={58} height={58} color="#b1ffd6" strokeWidth={1.35} />
      <path d="M149 168h22m-16 6h10" fill="none" stroke="#64e7a7" />
    </g>
    <path d="M44 179c16 23 104 1 158-26 46-23 76-46 72-61" fill="none" stroke="#4cca94" strokeOpacity=".45" />
    <path className="core-signal" d="M44 179c16 23 104 1 158-26 46-23 76-46 72-61" pathLength="100" fill="none" stroke="#abffd3" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="44" cy="179" r="4" fill="#8bf5be" /><circle cx="274" cy="92" r="4" fill="#8bf5be" />
  </svg>
}

function Hero() {
  const [showScene, setShowScene] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)')
    const update = () => setShowScene(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return <section id="home" className="hero">
    <div className="hero-grid" />
    <div className="hero-inner container">
      <div className="hero-copy">
        <div className="terminal-label"><span className="terminal-dot" /> root@sherry-verma:~# <strong>whoami</strong><span className="cursor">_</span></div>
        <p className="hero-kicker">DEVOPS ENGINEER <span>//</span> CLOUD ARCHITECTURE</p>
        <h1>SHERRY<br /><em>VERMA</em><span className="green">.</span></h1>
        <div className="hero-identity"><span className="identity-line" /><div><strong>Senior DevOps Engineer</strong><small>9 Years of Engineering Excellence</small></div></div>
        <p className="hero-description">Engineering resilient cloud infrastructure, automating complex deployments, and building highly available systems at scale.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#experience">Explore My Experience <ArrowUpRight size={16} /></a>
          <a className="button button-outline" href="#contact">Let's Connect <ArrowRight size={16} /></a>
        </div>
        <a className="resume-link" href={`${import.meta.env.BASE_URL}Sherry-Verma-Resume.pdf`} download><ArrowDownToLine size={15} /> Download Resume <span>PDF</span></a>
      </div>
      <div className="hero-visual" aria-label="Illustration of a connected cloud infrastructure ecosystem">
        <div className="visual-top"><span><i /> LIVE INFRASTRUCTURE</span><span>SYS.01 / CLOUD</span></div>
        <div className="visual-stage">
          {showScene && <Suspense fallback={null}><InfrastructureScene /></Suspense>}
          <CloudCoreIllustration />
          <span className="visual-caption">CLOUD CORE</span>
        </div>
        <div className="scene-tags">
          <div className="scene-tag tag-one"><Box size={14} /><span>KUBERNETES<small>ORCHESTRATION</small></span></div>
          <div className="scene-tag tag-two"><Server size={14} /><span>COMPUTE<small>NODE ACTIVE</small></span></div>
          <div className="scene-tag tag-three"><Database size={14} /><span>DATA LAYER<small>CONNECTED</small></span></div>
        </div>
        <div className="visual-bottom"><span>● NETWORK ONLINE</span><span>INFRASTRUCTURE / 001</span></div>
      </div>
    </div>
    <div className="hero-bottom container">
      <div className="availability"><span className="pulse-dot" /> AVAILABLE FOR CONVERSATIONS <span className="separator">/</span> GURUGRAM, INDIA</div>
      <a href="#about">SCROLL TO EXPLORE <ArrowDown size={14} /></a>
    </div>
    <div className="hero-index">01 — 07</div>
  </section>
}

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(value)
  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 800, 1)
        setCount(Math.round(progress * value))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    observer.observe(element)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [value])
  return <span ref={ref} aria-label={`${value}${suffix}`}>{count}{suffix}</span>
}

function About() {
  return <section id="about" className="section about-section"><div className="container">
    <SectionHeading index="01" label="THE OPERATOR" title="Building infrastructure that never sleeps." description="A little about the person behind the systems." />
    <div className="about-grid">
      <div className="about-lead"><div className="quote-mark">“</div><p>Great infrastructure is invisible.<br /><span>Its impact isn’t.</span></p><div className="signature"><span>SV</span><div>SHERRY VERMA<small>SENIOR DEVOPS ENGINEER</small></div></div></div>
      <div className="about-copy"><p>Dynamic and results-oriented Senior DevOps Engineer with 9 years of experience designing, automating, and managing cloud infrastructure and application deployment ecosystems.</p><p>Specialized in AWS cloud architecture, Kubernetes orchestration, CI/CD automation, infrastructure as code, production reliability, disaster recovery, and cloud cost optimization.</p><p>Experienced in leading infrastructure initiatives, improving deployment efficiency, strengthening security practices, and building highly available distributed systems.</p></div>
    </div>
    <div className="metrics"><div><strong><Counter value={9} suffix="+" /></strong><small>YEARS EXPERIENCE</small></div><div><strong><Counter value={4} /></strong><small>ORGANIZATIONS</small></div><div><Cloud /><small>CLOUD INFRASTRUCTURE</small></div><div><Radio /><small>PRODUCTION RELIABILITY</small></div></div>
  </div></section>
}

function Skills() {
  const [selected, setSelected] = useState(0)
  const [focused, setFocused] = useState('AWS')
  const group = skillGroups[selected]
  return <section id="skills" className="section skills-section"><div className="container">
    <SectionHeading index="02" label="TOOLS OF THE TRADE" title="Technical arsenal." description="A connected toolkit, built for the complexity of production." />
    <div className="skills-panel">
      <div className="skills-categories"><div className="panel-caption">SYSTEM CAPABILITIES <span>0{selected + 1} / 05</span></div>{skillGroups.map((item, index) => <button key={item.name} className={selected === index ? 'category active' : 'category'} onClick={() => { setSelected(index); setFocused(item.skills[0]) }}><span><small>0{index + 1}</small>{item.name}</span><ArrowUpRight size={15} /></button>)}</div>
      <div className="skills-content"><div className="skills-content-top"><span><i /> ACTIVE CATEGORY</span><span>SELECT A TECHNOLOGY TO EXPLORE</span></div><div className="skill-cloud">{group.skills.map((skill, index) => <button key={skill} className={focused === skill ? 'skill-chip selected' : 'skill-chip'} onMouseEnter={() => setFocused(skill)} onFocus={() => setFocused(skill)} onClick={() => setFocused(skill)}><span className="skill-symbol">{['✳', '◇', '⌘', '⬡', '◈'][index % 5]}</span>{skill}<ArrowUpRight size={13} /></button>)}</div><div className="skill-detail"><div><span className="detail-label">TECHNOLOGY / {focused.toUpperCase()}</span><p>{descriptions[focused]}</p></div><Network size={26} /></div></div>
    </div>
    <div className="section-footnote"><span>ENGINEERED FOR THE REAL WORLD</span><span>● &nbsp; ALWAYS LEARNING</span></div>
  </div></section>
}

function Experience() {
  return <section id="experience" className="section"><div className="container">
    <SectionHeading index="03" label="THE JOURNEY" title="Engineering journey." description="A career spent building, breaking, learning, and making systems better." />
    <div className="timeline">{experiences.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-marker"><span>0{index + 1}</span><i /></div><details className="experience-card" open={index === 0 ? true : undefined}><summary><div className="experience-main"><div className="company-line"><span className="company-icon">{item.company.slice(0, 1)}</span><span>{item.company}<small>{item.location}</small></span></div><div><h3>{item.role}</h3><p>{item.summary}</p></div></div><div className="experience-meta"><span>{item.dates}</span><span className="expand-icon"><ChevronDown size={18} /></span></div></summary><div className="experience-details">{item.highlight && <div className="experience-highlight"><Zap size={15} /> {item.highlight}</div>}<ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div></details></article>)}</div>
  </div></section>
}

const impacts = [
  { icon: Box, number: '01', title: 'Docker Image Optimization', text: 'Led an organization-wide initiative to reduce average image size from 800MB to under 200MB.', tag: '75% SMALLER IMAGES' },
  { icon: Globe2, number: '02', title: 'Multi-Region Disaster Recovery', text: 'Designed disaster recovery infrastructure for microservices and databases, prioritizing continuity and resilience.', tag: 'BUILT FOR RESILIENCE' },
  { icon: ShieldCheck, number: '03', title: 'Infrastructure Security', text: 'Integrated AWS Secrets Manager, promoted IAM adoption, and removed hard-coded secrets and unnecessary public access.', tag: 'SECURITY BY DESIGN' },
  { icon: GitBranch, number: '04', title: 'CI/CD Automation', text: 'Automated Jenkins workflows, optimized repository checkout, and streamlined HeapDump and TCPDump collection.', tag: 'AUTOMATION FIRST' },
]
function Impact() {
  return <section id="impact" className="section impact-section"><div className="container">
    <SectionHeading index="04" label="SELECTED IMPACT" title="Impact beyond infrastructure." description="The work behind systems that are more efficient, secure, and resilient." />
    <div className="impact-grid">{impacts.map(({ icon: Icon, ...item }) => <article className="impact-card" key={item.number}><div className="impact-top"><span className="impact-icon"><Icon size={22} /></span><span> / {item.number}</span></div><div className="impact-art"><span /><span /><span /><span /><span /><span /><span /></div><h3>{item.title}</h3><p>{item.text}</p><div className="impact-tag"><span>↗</span> {item.tag}</div></article>)}</div>
  </div></section>
}

const architecture = [
  { icon: Globe2, name: 'Load Balancer', type: 'PUBLIC SUBNET', description: 'Routes incoming traffic across available services.' },
  { icon: Layers3, name: 'Kubernetes / EKS', type: 'PRIVATE SUBNET', description: 'Orchestrates containerized application workloads.' },
  { icon: Container, name: 'Docker Containers', type: 'WORKLOADS', description: 'Packages applications into portable runtime units.' },
  { icon: GitBranch, name: 'Jenkins + ArgoCD', type: 'DELIVERY', description: 'Automates CI/CD and GitOps application delivery.' },
  { icon: Radio, name: 'Prometheus + Grafana', type: 'OBSERVABILITY', description: 'Collects metrics and visualizes system health.' },
  { icon: Database, name: 'Databases + S3', type: 'DATA LAYER', description: 'Stores application data and durable objects.' },
]
function Architecture() {
  const [selected, setSelected] = useState(0)
  return <section id="architecture" className="section architecture-section"><div className="container">
    <SectionHeading index="05" label="SYSTEMS THINKING" title="Inside my infrastructure mind." description="A conceptual look at the building blocks of resilient cloud architecture." />
    <div className="architecture-panel"><div className="architecture-bar"><span><Cloud size={15} /> AWS CLOUD <span className="slash">/</span> VPC</span><span><i /> CONCEPTUAL ARCHITECTURE</span></div><div className="architecture-body"><div className="architecture-grid">{architecture.map(({ icon: Icon, name, type }, index) => <button key={name} onMouseEnter={() => setSelected(index)} onFocus={() => setSelected(index)} onClick={() => setSelected(index)} className={selected === index ? 'architecture-node selected' : 'architecture-node'}><span className="node-icon"><Icon size={20} /></span><span><small>{type}</small><strong>{name}</strong></span><ArrowUpRight size={14} /></button>)}</div><div className="architecture-detail"><span className="detail-label">NODE 0{selected + 1} / 06</span><h3>{architecture[selected].name}</h3><p>{architecture[selected].description}</p><div className="architecture-signal"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div></div></div><div className="architecture-note">Illustrative architecture only — not a representation of a single production deployment.</div></div>
  </div></section>
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2500) } catch { setCopied(false) }
  }
  return <section id="contact" className="contact-section"><div className="container">
    <div className="education"><div><span className="eyebrow"><span>06 /</span> FOUNDATION</span><h3>B.Tech in Computer Science &amp; Engineering</h3><p>ABES Institute of Technology, Ghaziabad</p></div><span>SEPTEMBER 2014 — JULY 2018</span></div>
    <div className="contact-content"><div className="eyebrow"><span>07 /</span> WHAT'S NEXT</div><h2>Let's engineer<br /><em>something resilient.</em></h2><p>Have an interesting infrastructure challenge, a cloud transformation initiative, or an opportunity to build systems at scale? Let's connect.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${email}`}><Mail size={16} /> Email Me <ArrowUpRight size={16} /></a>{linkedinUrl ? <a className="button button-outline" href={linkedinUrl} target="_blank" rel="noreferrer"><Link2 size={16} /> LinkedIn <ExternalLink size={14} /></a> : <span className="linkedin-unavailable"><Link2 size={15} /> LinkedIn profile available on request</span>}</div><div className="contact-details"><div><small>EMAIL</small><span>{email} <button onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={15} /> : <Copy size={15} />}</button></span><span className="sr-only" aria-live="polite">{copied ? 'Email copied' : ''}</span></div><div><small>PHONE</small><a href="tel:+919999812688">9999812688</a></div><div><small>LOCATION</small><span>Gurugram, India</span></div></div></div>
    <div className="terminal-closing"><Terminal size={15} /><span>root@sherry-verma:~# <strong>echo "Let's build something extraordinary."</strong><b>_</b></span></div>
    <footer><a className="brand" href="#home"><span className="brand-icon">&gt;_</span><span>SHERRY<span className="brand-muted">.VERMA</span></span></a><span>DESIGNED FOR RESILIENCE. BUILT WITH INTENT.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div></section>
}

export default function App() {
  return <><Navigation /><main><Hero /><About /><Skills /><Experience /><Impact /><Architecture /><Contact /></main></>
}
